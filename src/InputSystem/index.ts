import { CELL_SIZE } from '@/constants'

type GridPos = { row: number; col: number }
type CellCallback = (type, pos: GridPos) => void

class InputSystem {
    private canvas: HTMLCanvasElement
    private dragging = false
    private onCellClick?: CellCallback

    constructor(canvas: HTMLCanvasElement) {
        this.canvas = canvas
        this.bindEvents()
    }

    /* ----------- 对外注册接口 ----------- */
    onCellEdit(cb: CellCallback) {
        this.onCellClick = cb
    }

    /* ----------- 事件绑定 ----------- */
    private bindEvents() {
        this.canvas.addEventListener('mousedown', e => {
            this.dragging = true
            this.emitCell('mousedown', e)
        })

        this.canvas.addEventListener('mousemove', e => {
            if (this.dragging) {
                this.emitCell('mousemove', e)
            }
        })

        window.addEventListener('mouseup', () => {
            this.dragging = false
        })
    }

    /* ----------- 坐标转换 ----------- */
    private emitCell(type, e: MouseEvent) {
        if (!this.onCellClick) return
        const { gridX, gridY } = this.getGridFromEvent(e)
        this.onCellClick(type, { row: gridX, col: gridY })
    }

    getGridFromEvent(e: MouseEvent) {
        const rect = this.canvas.getBoundingClientRect()
        const canvasX = e.clientX - rect.left
        const canvasY = e.clientY - rect.top
        const gridX = this.toCell(canvasX, CELL_SIZE, this.canvas.width)
        const gridY = this.toCell(canvasY, CELL_SIZE, this.canvas.height)
        return {
            gridX,
            gridY
        }
    }

    /**
     * 
     * @param x 当前canvas坐标
     * @param cellSize 单元格大小
     * @param max canvas的边界
     * @returns 当前在第几格子
     */
    toCell(x: number, cellSize: number, max: number) {
        if (x < 0) return 0;
        if (x > max) return max;
        return Math.floor(x / cellSize);
    }
}

export default InputSystem
