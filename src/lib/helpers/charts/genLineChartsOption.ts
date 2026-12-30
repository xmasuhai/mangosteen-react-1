import type { ILineChartsItem } from '@/global'
import type { EChartsOption, TooltipComponentFormatterCallbackParams } from 'echarts'

/**
 * @Description: 生成折线图配置
 * @Author: xmasuhai
 * @Date: 2026-12-30 17:51:21
 * @LastEditors: xmasuhai
 * @LastEditTime: 2026-12-30 17:51:48
 * @FilePath: src/lib/helpers/charts/genLineChartsOption.ts
 */
export const genLineChartsOption = (
  xItems: ILineChartsItem['x'][],
  yItems: ILineChartsItem['y'][]
): EChartsOption => ({
  grid: { left: 0, right: 0, top: '20%', bottom: '20%' },
  tooltip: {
    show: true,
    confine: true,
    // 改用 axis 坐标轴触发，主要在柱状图，折线图等会使用类目轴的图表中使用
    trigger: 'axis',
    formatter: (params: TooltipComponentFormatterCallbackParams) => {
      if (!Array.isArray(params) || params.length === 0) {
        return ''
      }
      const firstParam = params[0]
      if (!firstParam) {
        return ''
      }
      const { seriesName, marker, name, data } = firstParam
      const partsDate = name.split('-')
      const label = `${partsDate[0]}年${partsDate[1]}月${partsDate[2]}日`
      const dataValue = data === null ? '无数据' : `¥ ${data as string}元`
      return `
                <div>
                  <div style="font-size:14px;color:#6d6e73;font-weight:400;margin-left:2px">
                    ${marker as string} ${seriesName}
                  </div>
                  <div style="font-size:14px;color:#6d6e73;">
                    <span style="" >${label}</span>
                    <span style="float:right;margin-left:20px;font-weight:900" >${dataValue}</span>
                  </div>
                </div>
              `
    },
  },
  xAxis: {
    type: 'category',
    data: xItems,
    axisLabel: {
      formatter: (label: string /* index: number */) => {
        const sliceSignIndex = label.indexOf('-')
        return label.slice(sliceSignIndex + 1)
      },
    },
  },
  yAxis: {
    type: 'value',
    axisLabel: {
      show: false,
    },
  },
  series: [
    {
      name: '销量',
      type: 'line',
      data: yItems,
      emphasis: {
        focus: 'series',
        scale: 2,
        blurScope: 'series',
        itemStyle: {
          borderWidth: 3,
        },
      },
    },
  ],
})
