class AudioVisualizer {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        this.analyser = this.audioContext.createAnalyser();
        this.analyser.fftSize = 256;
        this.dataArray = new Uint8Array(this.analyser.frequencyBinCount);
        this.animate();
    }

    animate = () => {
        requestAnimationFrame(this.animate);

        this.analyser.getByteFrequencyData(this.dataArray);

        // Очистка
        this.ctx.fillStyle = 'rgba(20, 20, 30, 0.2)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Рисуем сферу из столбцов
        const barWidth = (this.canvas.width / this.dataArray.length) * 2.5;
        let x = 0;

        for (let i = 0; i < this.dataArray.length; i++) {
            const barHeight = (this.dataArray[i] / 255) * this.canvas.height;

            // Градиент цвета
            const hue = (i / this.dataArray.length) * 360;
            this.ctx.fillStyle = `hsl(${hue}, 100%, 50%)`;
            this.ctx.globalAlpha = 0.8;

            // Центральное расположение
            const centerX = this.canvas.width / 2;
            const centerY = this.canvas.height / 2;

            // Рисуем со скругленными концами
            this.ctx.beginPath();
            this.ctx.moveTo(x, centerY - barHeight / 2);
            this.ctx.lineTo(x, centerY + barHeight / 2);
            this.ctx.lineWidth = barWidth;
            this.ctx.lineCap = 'round';
            this.ctx.stroke();

            x += barWidth;
        }

        this.ctx.globalAlpha = 1.0;
    }
}
