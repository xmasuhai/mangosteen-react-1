import { cn } from 'cn'
import React, { useEffect } from 'react'
import type { EChartsOption } from 'echarts'
import { useChartTooltipCarousel } from '@/hooks/useChartCarousel'
import { useChartLifeCycle } from '@/hooks/useChartLifeCycle'
import type { ILineChartsItem } from '@/global.d.ts'
import { genLineChartsOption } from '@/lib/helpers/charts/genLineChartsOption.ts'

interface Props {
  className?: string
  chartData?: ILineChartsItem[]
}

export const DateAmountChart: React.FC<Props> = ({ className, chartData }) => {
  const { chartId, chartDomRef, chartInstanceRef } = useChartLifeCycle()
  // 2. 负责监听 chartData 变化重新渲染图表
  useEffect(() => {
    const xItems = chartData?.map((item) => item.x) ?? []
    const yItems = chartData?.map((item) => item.y) ?? []
    // 如果组件已经卸载，则不执行下一步渲染，防止严格模式（Strict Mode） 触发组件双重渲染
    if (!chartInstanceRef.current || chartInstanceRef.current?.isDisposed()) {
      return
    }
    const option: EChartsOption = genLineChartsOption(xItems, yItems)
    // 3. 渲染图表数据
    chartInstanceRef.current.setOption(option)
  }, [chartData, chartInstanceRef])
  // 轮播 tooltip
  useChartTooltipCarousel({
    chartInstance: chartInstanceRef,
    chartDomRef,
    dataLength: chartData?.length ?? 0,
    initDelay: 800,
    interval: 1800,
  })
  return <div ref={chartDomRef} id={chartId} className={cn(className)} />
}
