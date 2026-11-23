import { useState, useEffect, useCallback, useRef } from 'react';
import { RootCauseSummary, CauseBreakdownItem, DiagnosticReviewItem } from '../types/rootCause';
import { rootCauseService } from '../services/rootCauseService';

export function useRootCauseData() {
  const [summary, setSummary] = useState<RootCauseSummary>({
    accuracy_pct: 92.4,
    validated_reviews: 48,
    dominant_cause: 'PoE Power / Voltage Drop',
    dominant_pct: 42,
    total_anomalies: 43,
  });
  const [causes, setCauses] = useState<CauseBreakdownItem[]>([]);
  const [reviews, setReviews] = useState<DiagnosticReviewItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [disputeItem, setDisputeItem] = useState<DiagnosticReviewItem | null>(null);
  const [recalibrating, setRecalibrating] = useState(false);

  const chartRef = useRef<HTMLDivElement>(null);

  const fetchData = useCallback(async (signal?: AbortSignal) => {
    try {
      setLoading(true);
      setError(null);
      const [analytics, reviewList] = await Promise.all([
        rootCauseService.getRootCauseAnalytics(signal),
        rootCauseService.getDiagnosticReviews(signal),
      ]);

      if (!signal?.aborted) {
        setSummary(analytics.summary);
        setCauses(analytics.causes);
        setReviews(reviewList);
      }
    } catch (err: any) {
      if (err.name !== 'AbortError') {
        setError(err.message || 'Failed to load root cause analytics');
      }
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchData(controller.signal);

    return () => {
      controller.abort();
    };
  }, [fetchData]);

  // Operator confirms AI diagnosis (ISSUE-06)
  const handleConfirm = useCallback(async (id: number) => {
    try {
      await rootCauseService.submitFeedback({
        incident_id: id,
        diagnosis_correct: true,
        operator: 'Tech On-Duty',
        resolution_notes: 'Confirmed by field operator validation.',
      });

      setReviews((prev) =>
        prev.map((r) =>
          r.id === id ? { ...r, status: 'VERIFIED', verified_by: 'Tech On-Duty' } : r
        )
      );

      setSummary((prev) => ({
        ...prev,
        validated_reviews: prev.validated_reviews + 1,
      }));
    } catch (err: any) {
      console.error('Failed to submit validation feedback:', err);
    }
  }, []);

  // Operator disputes diagnosis and logs actual cause (ISSUE-06)
  const handleSubmitDispute = useCallback(
    async (actualCause: string, notes: string) => {
      if (!disputeItem) return;
      try {
        await rootCauseService.submitFeedback({
          incident_id: disputeItem.id,
          diagnosis_correct: false,
          operator: 'Tech On-Duty',
          actual_cause: actualCause,
          resolution_notes: notes,
        });

        setReviews((prev) =>
          prev.map((r) =>
            r.id === disputeItem.id
              ? {
                  ...r,
                  status: 'DISPUTED',
                  verified_by: 'Tech On-Duty (Disputed)',
                  actual_cause: actualCause,
                }
              : r
          )
        );

        setSummary((prev) => ({
          ...prev,
          validated_reviews: prev.validated_reviews + 1,
        }));
        setDisputeItem(null);
      } catch (err: any) {
        console.error('Failed to submit dispute:', err);
      }
    },
    [disputeItem]
  );

  // One-click Export as PNG (ISSUE-38)
  const exportChartPng = useCallback(() => {
    try {
      const element = chartRef.current;
      if (!element) return;

      // Draw SVG/HTML onto canvas
      const canvas = document.createElement('canvas');
      const width = 840;
      const height = 480;
      canvas.width = width * 2; // Hi-DPI 2x
      canvas.height = height * 2;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      ctx.scale(2, 2);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, width, height);

      // Render Title Header
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 18px Inter, sans-serif';
      ctx.fillText('UCEK-JNTUK CCTV Surveillance — Top Failure Root Causes', 30, 45);

      ctx.fillStyle = '#64748b';
      ctx.font = '12px Inter, sans-serif';
      ctx.fillText('Root cause distribution telemetry across 43 recent anomalous events', 30, 70);

      // Render Horizontal Bars
      let y = 110;
      causes.forEach((item) => {
        ctx.fillStyle = '#1e293b';
        ctx.font = 'bold 13px Inter, sans-serif';
        ctx.fillText(item.cause, 30, y);

        ctx.fillStyle = '#64748b';
        ctx.font = '11px monospace';
        ctx.fillText(`${item.percentage}% (${item.occurrences} incidents)`, width - 180, y);

        // Track bar
        ctx.fillStyle = '#f1f5f9';
        ctx.fillRect(30, y + 10, width - 60, 10);

        // Fill bar
        ctx.fillStyle = item.color.includes('blue')
          ? '#2563eb'
          : item.color.includes('amber')
          ? '#f59e0b'
          : item.color.includes('indigo')
          ? '#6366f1'
          : '#f43f5e';
        ctx.fillRect(30, y + 10, ((width - 60) * item.percentage) / 100, 10);

        y += 65;
      });

      // Trigger direct download
      const imageUri = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `CCTV-Root-Causes-Report-${new Date().toISOString().slice(0, 10)}.png`;
      link.href = imageUri;
      link.click();
    } catch (err) {
      console.error('Failed to export chart PNG:', err);
    }
  }, [causes]);

  const handleRecalibrate = useCallback(async () => {
    try {
      setRecalibrating(true);
      await rootCauseService.recalibrateAI();
      await fetchData();
    } catch (err) {
      console.error('Failed to recalibrate:', err);
    } finally {
      setRecalibrating(false);
    }
  }, [fetchData]);

  return {
    summary,
    causes,
    reviews,
    loading,
    error,
    chartRef,
    disputeItem,
    openDispute: (item: DiagnosticReviewItem) => setDisputeItem(item),
    closeDispute: () => setDisputeItem(null),
    handleConfirm,
    handleSubmitDispute,
    exportChartPng,
    handleRecalibrate,
    recalibrating,
    refetch: () => fetchData(),
  };
}
