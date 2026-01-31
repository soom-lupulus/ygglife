import Graph from "./RenderSystem/Graph";
import Menu from "./UISystem/Menu";
import World from "./SimulationSystem/World";
import Rule from "./SimulationSystem/Rule";
import InputSystem from "./InputSystem";

class GL {
    private world: World;
    private rule: Rule;
    private graph: Graph;
    private menu: Menu;
    private input: InputSystem;
    private rafId: number | null = null;

    private lastTime = 0;
    private accumulator = 0; // 时间累加器
    private readonly TIMESTEP = 1000 / 60; // 16.666ms
    constructor() {
        const canvas = document.getElementById('game') as (HTMLCanvasElement | null);
        if (!canvas) console.error('画布未创建！')
        this.graph = new Graph(canvas)
        this.world = new World()
        this.rule = new Rule()
        this.menu = new Menu()
        this.input = new InputSystem(canvas)

        this.bindUI()
        this.bindInput()

        // 初始渲染一次
        this.graph.render(this.world.getGrid());
    }
    /* ---------------- UI ---------------- */
    bindUI() {
        this.menu.onClear(() => {
            this.stopLoop();
            this.world.reset();
            this.graph.render(this.world.getGrid());
        })
        this.menu.onStart(() => {
            if (!this.world.isRunning()) {
                this.world.start();
                this.startLoop();
            }
        })
        this.menu.onStop(() => {
            this.stopLoop();
        })
        // this.menu.onStep(() => {
        //     this.world.step();
        //     this.graph.render(this.world.getGrid());
        // });
    }
    /* ---------------- Input ---------------- */
    private bindInput() {
        this.input.onCellEdit((type, { row, col }) => {
            if (!this.world.isRunning()) {
                this.world.toggleCell(row, col);
                this.graph.drawCell(row, col)
                // this.graph.render(this.world.getGrid());
            }
        });
    }
    /* ---------------- Loop ---------------- */
    private startLoop() {
        if (this.rafId !== null) return; // 防止重复启动
        this.loop(0);
    }

    private stopLoop() {
        if (this.rafId !== null) {
            cancelAnimationFrame(this.rafId);
            this.rafId = null;
        }
        this.world.stop();
    }

    private loop = (time: number) => {
        if (!this.lastTime) this.lastTime = time; // 初始化时间基准
        let frameTime = time - this.lastTime
        this.lastTime = time;
        // 防止标签页后台切换后瞬间产生巨大的 delta (螺旋上升效应)
        this.accumulator += Math.min(frameTime, 250)
        while (this.accumulator >= this.TIMESTEP) {
            this.accumulator -= this.TIMESTEP
            if (this.world.isRunning()) {
                this.world.step();
                this.menu.setGeneration(this.world.getGeneration())
            }
        }
        this.graph.render(this.world.getGrid());
        this.rafId = requestAnimationFrame(this.loop);
    };
}

export default GL