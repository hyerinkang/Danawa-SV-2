import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Activity, Car, TrendingUp, Calendar, RefreshCw, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ThemeToggle } from "@/components/theme-toggle";
import { ModelCard } from "@/components/model-card";
import { Filters } from "@/components/filters";
import type { Nation, RadarResponse } from "@shared/schema";

function getAvailableMonths(): string[] {
  const months: string[] = [];
  const now = new Date();
  
  for (let i = 1; i <= 12; i++) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    months.push(`${year}-${month}-00`);
  }
  
  return months;
}

function formatMonthDisplay(month: string): string {
  const match = month.match(/^(\d{4})-(\d{2})-00$/);
  if (!match) return month;
  const [, year, monthNum] = match;
  return `${year}년 ${parseInt(monthNum)}월`;
}

function ModelCardSkeleton() {
  return (
    <Card className="relative">
      <div className="absolute -left-1 -top-1 z-10">
        <Skeleton className="h-7 w-7 rounded-md" />
      </div>
      <div className="p-4 pt-5">
        <div className="flex items-start gap-3 mb-4">
          <Skeleton className="h-10 w-10 rounded-lg" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-3 w-1/2" />
          </div>
        </div>
        <div className="flex items-baseline justify-between mb-4">
          <Skeleton className="h-8 w-24" />
          <Skeleton className="h-5 w-16" />
        </div>
        <Skeleton className="h-20 w-full rounded-lg mb-4" />
        <Skeleton className="h-9 w-full" />
      </div>
    </Card>
  );
}

function EmptyState({ message }: { message: string }) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-16">
      <div className="rounded-full bg-muted p-4 mb-4">
        <Car className="h-8 w-8 text-muted-foreground" />
      </div>
      <p className="text-muted-foreground text-center">{message}</p>
    </div>
  );
}

function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-16">
      <div className="rounded-full bg-destructive/10 p-4 mb-4">
        <AlertCircle className="h-8 w-8 text-destructive" />
      </div>
      <p className="text-muted-foreground text-center mb-4">데이터를 불러오는 중 오류가 발생했습니다</p>
      <Button variant="outline" onClick={onRetry} className="gap-2">
        <RefreshCw className="h-4 w-4" />
        다시 시도
      </Button>
    </div>
  );
}

export default function Dashboard() {
  const availableMonths = useMemo(() => getAvailableMonths(), []);
  const [selectedMonth, setSelectedMonth] = useState(availableMonths[0]);
  const [nation, setNation] = useState<Nation>("domestic");
  const [minSales, setMinSales] = useState(300);
  const [excludeNew, setExcludeNew] = useState(false);

  const { data, isLoading, isError, refetch, isFetching } = useQuery<RadarResponse>({
    queryKey: ["/api/radar", selectedMonth, nation],
    queryFn: async () => {
      const params = new URLSearchParams({
        month: selectedMonth,
        nation: nation,
      });
      const res = await fetch(`/api/radar?${params.toString()}`);
      if (!res.ok) {
        throw new Error("Failed to fetch radar data");
      }
      return res.json();
    },
  });

  const filteredModels = useMemo(() => {
    if (!data?.models) return [];
    
    return data.models
      .filter((model) => {
        if (model.sales < minSales) return false;
        if (excludeNew && model.prevSales === 0) return false;
        if (model.momAbs <= 0) return false;
        return true;
      })
      .sort((a, b) => b.score - a.score)
      .slice(0, 20);
  }, [data?.models, minSales, excludeNew]);

  const totalModels = data?.models?.length ?? 0;
  const surgeModels = data?.models?.filter(m => m.momAbs > 0).length ?? 0;
  const avgGrowth = data?.models?.length 
    ? (data.models.reduce((sum, m) => sum + m.momPct, 0) / data.models.length * 100).toFixed(1)
    : "0";

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4">
          <div className="flex h-16 items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Activity className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-foreground leading-tight" data-testid="text-app-title">급상승 레이더</h1>
                <p className="text-xs text-muted-foreground hidden sm:block" data-testid="text-app-subtitle">다나와 자동차 판매 트렌드</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => refetch()}
                disabled={isFetching}
                data-testid="button-refresh"
              >
                <RefreshCw className={`h-4 w-4 ${isFetching ? "animate-spin" : ""}`} />
              </Button>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        <div className="mb-6 space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 flex-wrap">
            <div className="flex items-center gap-3 flex-1 flex-wrap">
              <Calendar className="h-4 w-4 text-muted-foreground flex-shrink-0" />
              <Select value={selectedMonth} onValueChange={setSelectedMonth}>
                <SelectTrigger className="w-full sm:w-[200px]" data-testid="select-month">
                  <SelectValue placeholder="월 선택" />
                </SelectTrigger>
                <SelectContent>
                  {availableMonths.map((month) => (
                    <SelectItem key={month} value={month} data-testid={`option-month-${month}`}>
                      {formatMonthDisplay(month)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Tabs value={nation} onValueChange={(v) => setNation(v as Nation)} className="w-full sm:w-auto">
              <TabsList className="w-full sm:w-auto grid grid-cols-2" data-testid="tabs-nation">
                <TabsTrigger value="domestic" className="gap-2" data-testid="tab-domestic">
                  <Car className="h-4 w-4" />
                  국산차
                </TabsTrigger>
                <TabsTrigger value="export" className="gap-2" data-testid="tab-export">
                  <Car className="h-4 w-4" />
                  수입차
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20" data-testid="card-stat-total">
              <CardContent className="pt-4">
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                    <Car className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">전체 모델</p>
                    <p className="text-xl font-bold tabular-nums text-foreground" data-testid="text-total-models">
                      {isLoading ? "-" : totalModels}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-emerald-500/5 to-emerald-500/10 border-emerald-500/20" data-testid="card-stat-surge">
              <CardContent className="pt-4">
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/10">
                    <TrendingUp className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">상승 모델</p>
                    <p className="text-xl font-bold tabular-nums text-foreground" data-testid="text-surge-models">
                      {isLoading ? "-" : surgeModels}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-amber-500/5 to-amber-500/10 border-amber-500/20" data-testid="card-stat-growth">
              <CardContent className="pt-4">
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
                    <Activity className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">평균 증감률</p>
                    <p className="text-xl font-bold tabular-nums text-foreground" data-testid="text-avg-growth">
                      {isLoading ? "-" : `${avgGrowth}%`}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <aside className="order-2 lg:order-1">
            <div className="sticky top-24">
              <Filters
                minSales={minSales}
                onMinSalesChange={setMinSales}
                excludeNew={excludeNew}
                onExcludeNewChange={setExcludeNew}
              />
              
              {data?.lastUpdated && (
                <p className="mt-4 text-xs text-muted-foreground text-center">
                  마지막 업데이트: {new Date(data.lastUpdated).toLocaleString("ko-KR")}
                </p>
              )}
            </div>
          </aside>

          <section className="order-1 lg:order-2">
            <div className="mb-4 flex items-center justify-between gap-4 flex-wrap">
              <h2 className="text-lg font-semibold text-foreground" data-testid="text-section-title">
                Top 20 급상승 모델
              </h2>
              <span className="text-sm text-muted-foreground" data-testid="text-filtered-count">
                {filteredModels.length}개 표시
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {isLoading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <ModelCardSkeleton key={i} />
                ))
              ) : isError ? (
                <ErrorState onRetry={() => refetch()} />
              ) : filteredModels.length === 0 ? (
                <EmptyState message="조건에 맞는 모델이 없습니다. 필터를 조정해 보세요." />
              ) : (
                filteredModels.map((model, index) => (
                  <ModelCard key={model.id} model={model} rank={index + 1} />
                ))
              )}
            </div>
          </section>
        </div>
      </main>

      <footer className="border-t bg-muted/30 py-6 mt-12" data-testid="footer">
        <div className="container mx-auto px-4">
          <p className="text-center text-xs text-muted-foreground" data-testid="text-footer-source">
            데이터 출처:{" "}
            <a
              href="https://auto.danawa.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground transition-colors"
              data-testid="link-danawa"
            >
              다나와 자동차
            </a>
            {" "}(KAMA/KAIDA 공식 자료 기반)
          </p>
          <p className="text-center text-xs text-muted-foreground mt-1" data-testid="text-footer-disclaimer">
            본 서비스는 파생 지표(급상승 점수, 증감률, 랭크 변화) 분석을 제공합니다.
          </p>
        </div>
      </footer>
    </div>
  );
}
