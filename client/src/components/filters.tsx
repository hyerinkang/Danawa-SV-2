import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { SlidersHorizontal } from "lucide-react";

interface FiltersProps {
  minSales: number;
  onMinSalesChange: (value: number) => void;
  excludeNew: boolean;
  onExcludeNewChange: (value: boolean) => void;
}

export function Filters({
  minSales,
  onMinSalesChange,
  excludeNew,
  onExcludeNewChange,
}: FiltersProps) {
  const formatNumber = (num: number) => {
    return new Intl.NumberFormat("ko-KR").format(num);
  };

  return (
    <Card className="bg-card/50 backdrop-blur">
      <CardContent className="pt-4">
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium text-foreground" data-testid="text-filter-title">필터</span>
        </div>
        
        <div className="space-y-5">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <Label htmlFor="min-sales" className="text-sm text-muted-foreground">
                최소 판매량
              </Label>
              <span className="text-sm font-semibold tabular-nums text-foreground" data-testid="text-min-sales-value">
                {formatNumber(minSales)}대 이상
              </span>
            </div>
            <Slider
              id="min-sales"
              min={0}
              max={2000}
              step={50}
              value={[minSales]}
              onValueChange={(values) => onMinSalesChange(values[0])}
              className="w-full"
              data-testid="slider-min-sales"
            />
            <div className="flex justify-between gap-1 text-xs text-muted-foreground flex-wrap">
              <span>0</span>
              <span>500</span>
              <span>1,000</span>
              <span>1,500</span>
              <span>2,000</span>
            </div>
          </div>

          <div className="flex items-center space-x-3 pt-1">
            <Checkbox
              id="exclude-new"
              checked={excludeNew}
              onCheckedChange={(checked) => onExcludeNewChange(checked === true)}
              data-testid="checkbox-exclude-new"
            />
            <Label
              htmlFor="exclude-new"
              className="text-sm text-muted-foreground cursor-pointer select-none"
            >
              신규 진입 (전월 0대) 제외
            </Label>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
