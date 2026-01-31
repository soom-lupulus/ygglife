import { CELL_SIZE, ROWS, COLS, DPR, RULE } from '@/constants'
import { Cell, Grid } from '@/types'

class Graph {
    public canvas: HTMLCanvasElement
    public ctx: CanvasRenderingContext2D
    constructor(canvas: HTMLCanvasElement) {
        this.canvas = canvas
        this.ctx = canvas.getContext('2d');
        this.init()
        this.drawGridLine()
    }

    init() {
        const natureWidth = COLS * CELL_SIZE;
        const natureHeight = ROWS * CELL_SIZE;
        // 设置 Canvas 的 CSS 样式尺寸（显示尺寸）
        this.canvas.style.width = `${natureWidth}px`;
        this.canvas.style.height = `${natureHeight}px`;
        // 设置 Canvas 的原始尺寸（原始尺寸 = 样式尺寸 * dpr）
        this.canvas.width = natureWidth * DPR;
        this.canvas.height = natureHeight * DPR;
        console.log('样式尺寸: ', this.canvas.style.width);
        console.log('原始尺寸: ', this.canvas.width);
        // 缩放绘图上下文，使后续绘图按逻辑坐标进行，但渲染到高分辨率缓冲区
        this.ctx.scale(DPR, DPR);
        // 关闭图像平滑
        this.ctx.imageSmoothingEnabled = false;
    }

    render(grid: Grid) {
        this.clear()
        this.drawGridLine()
        this.drawCells(grid)
    }

    /**
     * @desc 绘制网格
     */
    drawGridLine() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        for (let i = 0; i < ROWS; i++) {
            for (let j = 0; j < COLS; j++) {
                this.ctx.strokeStyle = '#ddd';
                this.ctx.strokeRect(j * CELL_SIZE, i * CELL_SIZE, CELL_SIZE, CELL_SIZE);
            }
        }
    }
    drawCell(x: number, y: number) {
        this.ctx.fillRect(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE, CELL_SIZE)
    }

    drawCells(grid: Grid) {
        for (let i = 0; i < ROWS; i++) {
            for (let j = 0; j < COLS; j++) {
                if (grid[i][j]) {
                    this.ctx.fillStyle = '#000';
                    this.ctx.fillRect(j * CELL_SIZE, i * CELL_SIZE, CELL_SIZE, CELL_SIZE);
                }
            }
        }
    }

    clear() {
        this.drawGridLine()
    }

    // addEvent() {
    //     if (!this.canvas) throw new Error('canvas 不存在');

    //     this.canvas.addEventListener('click', e => {
    //         const { gridX, gridY } = this.getGridFromEvent(e)
    //         this.drawCell(gridX * CELL_SIZE, gridY * CELL_SIZE)
    //     })

    //     this.canvas.addEventListener('mousedown', e => {
    //         this.continuousMode = true
    //         const { gridX, gridY } = this.getGridFromEvent(e)
    //         this.drawCell(gridX * CELL_SIZE, gridY * CELL_SIZE)

    //     })

    //     this.canvas.addEventListener('mousemove', e => {
    //         if (this.continuousMode) {
    //             const { gridX, gridY } = this.getGridFromEvent(e)
    //             this.drawCell(gridX * CELL_SIZE, gridY * CELL_SIZE)
    //         }
    //     })

    //     this.canvas.addEventListener('mouseup', e => {
    //         if (this.continuousMode) {
    //             this.continuousMode = false
    //         }
    //     })

    // }



}

export default Graph
