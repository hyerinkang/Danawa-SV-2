import { ExternalLink, TrendingUp, TrendingDown, Minus, Car } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { RadarModel } from "@shared/schema";

interface ModelCardProps {
  model: RadarModel;
  rank: number;
}

export function ModelCard({ model, rank }: ModelCardProps) {
  const isPositiveGrowth = model.momAbs > 0;
  const isNewEntry = model.prevSales === 0 || model.prevRank === null;
  
  const formatNumber = (num: number) => {
    return new Intl.NumberFormat("ko-KR").format(num);
  };

  const formatPercent = (num: number) => {
    if (num > 500) return ">500%";
    return `${num >= 0 ? "+" : ""}${num.toFixed(1)}%`;
  };

  const getRankChangeDisplay = () => {
    if (model.rankChange === null || model.rankChange === 0) {
      return <Minus className="h-3.5 w-3.5 text-muted-foreground" />;
    }
    if (model.rankChange > 0) {
      return (
        <span className="flex items-center gap-0.5 text-emerald-600 dark:text-emerald-400">
          <TrendingUp className="h-3.5 w-3.5" />
          <span className="font-semibold">{model.rankChange}</span>
        </span>
      );
    }
    return (
      <span className="flex items-center gap-0.5 text-red-500 dark:text-red-400">
        <TrendingDown className="h-3.5 w-3.5" />
        <span className="font-semibold">{Math.abs(model.rankChange)}</span>
      </span>
    );
  };

  return (
    <Card className="group relative overflow-visible transition-all duration-200 hover-elevate" data-testid={`card-model-${model.id}`}>
      <div className="absolute -left-1 -top-1 z-10 flex h-7 w-7 items-center justify-center rounded-md bg-primary text-xs font-bold text-primary-foreground shadow-md">
        {rank}
      </div>
      
      <CardHeader className="flex flex-row items-start justify-between gap-3 pb-3 pt-4 flex-wrap">
        <div className="flex items-start gap-3 min-w-0 flex-1">
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-muted">
            <Car className="h-5 w-5 text-muted-foreground" />
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="truncate font-semibold text-foreground leading-tight" data-testid={`text-model-name-${model.id}`}>
              {model.modelName}
            </h3>
            {model.manufacturer && (
              <p className="text-xs text-muted-foreground mt-0.5">{model.manufacturer}</p>
            )}
          </div>
        </div>
        
        {isNewEntry && (
          <Badge variant="secondary" className="flex-shrink-0 text-xs font-medium bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
            NEW
          </Badge>
        )}
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="flex items-baseline justify-between gap-2 flex-wrap">
          <div>
            <span className="text-2xl font-bold tabular-nums text-foreground" data-testid={`text-sales-${model.id}`}>
              {formatNumber(model.sales)}
            </span>
            <span className="ml-1 text-sm text-muted-foreground">대</span>
          </div>
          <div className="text-right">
            <span className={`text-sm font-semibold tabular-nums ${isPositiveGrowth ? "text-emerald-600 dark:text-emerald-400" : "text-red-500 dark:text-red-400"}`}>
              {model.momAbs >= 0 ? "+" : ""}{formatNumber(model.momAbs)}대
            </span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 rounded-lg bg-muted/50 p-3">
          <div className="text-center">
            <p className="text-xs text-muted-foreground mb-1">전월 대비</p>
            <p className={`text-sm font-semibold tabular-nums ${isPositiveGrowth ? "text-emerald-600 dark:text-emerald-400" : "text-red-500 dark:text-red-400"}`} data-testid={`text-mom-pct-${model.id}`}>
              {formatPercent(model.momPct * 100)}
            </p>
          </div>
          <div className="text-center border-x border-border">
            <p className="text-xs text-muted-foreground mb-1">순위 변동</p>
            <div className="flex items-center justify-center" data-testid={`text-rank-change-${model.id}`}>
              {getRankChangeDisplay()}
            </div>
          </div>
          <div className="text-center">
            <p className="text-xs text-muted-foreground mb-1">현재 순위</p>
            <p className="text-sm font-semibold tabular-nums text-foreground">
              {model.rank}위
            </p>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          className="w-full gap-2"
          asChild
          data-testid={`button-danawa-link-${model.id}`}
        >
          <a href={model.danawaUrl} target="_blank" rel="noopener noreferrer">
            <ExternalLink className="h-4 w-4" />
            다나와 원문 보기
          </a>
        </Button>
      </CardContent>
    </Card>
  );
}
