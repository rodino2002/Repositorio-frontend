
import { Pie, PieChart } from "recharts"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
    type ChartConfig,
} from "@/components/ui/chart"

type ChartPieDonutProps = {
    pendentes: number
    recusado: number
    aprovados: number
}

const chartConfig = {
    quantidade: {
        label: "Trabalhos",
    },
    pendentes: {
        label: "Pendentes",
        color: "var(--chart-3)",
    },
    recusado: {
        label: "Recusados",
        color: "var(--chart-5)",
    },
    aprovados: {
        label: "Aprovados",
        color: "var(--chart-2)",
    },
} satisfies ChartConfig

export function ChartPieDonut({
    pendentes,
    recusado,
    aprovados,
}: ChartPieDonutProps) {
    const total = pendentes + recusado + aprovados

    const chartData = [
        { status: "pendentes", quantidade: pendentes, fill: "var(--color-pendentes)" },
        { status: "recusado", quantidade: recusado, fill: "var(--color-recusado)" },
        { status: "aprovados", quantidade: aprovados, fill: "var(--color-aprovados)" },
    ]

    const legendas = [
        { label: "Aprovados", quantidade: aprovados },
        { label: "Pendentes", quantidade: pendentes },
        { label: "Recusados", quantidade: recusado },
    ]

    return (
        <Card className="flex flex-col">
            <CardHeader>
                <CardTitle>Distribuição dos trabalhos</CardTitle>
                <CardDescription>
                    Trabalhos agrupados por estado
                </CardDescription>
            </CardHeader>

            <CardContent className="flex-1 pb-4">
                {total > 0 ? (
                    <ChartContainer
                        config={chartConfig}
                        className="mx-auto aspect-square max-h-[280px]"
                    >
                        <PieChart>
                            <ChartTooltip
                                cursor={false}
                                content={
                                    <ChartTooltipContent
                                        hideLabel
                                        nameKey="status"
                                    />
                                }
                            />

                            <Pie
                                data={chartData}
                                dataKey="quantidade"
                                nameKey="status"
                                innerRadius={65}
                                outerRadius={105}
                                strokeWidth={4}
                            />
                        </PieChart>
                    </ChartContainer>
                ) : (
                    <div className="flex h-[250px] items-center justify-center text-sm text-muted-foreground">
                        Ainda não existem trabalhos para apresentar.
                    </div>
                )}

            <div className="px-6 pb-5 text-center">
                <p className="text-2xl font-semibold">{total}</p>
                <p className="text-xs text-muted-foreground">
                    Trabalhos contabilizados no gráfico
                </p>
            </div>
            <div className="grid grid-cols-3 gap-2">
                {legendas.map((item) => {
                    const percentual = total > 0
                    ? (item.quantidade / total) * 100
                    : 0
                    
                    return (
                        <div key={item.label} className="text-center">
                            <p className="text-sm font-semibold">
                                {percentual.toFixed(1)}%
                            </p>
                            <p className="text-xs text-muted-foreground">
                                {item.label}
                            </p>
                            <p className="text-xs text-muted-foreground">
                                {item.quantidade} trabalhos
                            </p>
                        </div>
                    )
                })}
            </div>
                </CardContent>
        </Card>
    )
}
