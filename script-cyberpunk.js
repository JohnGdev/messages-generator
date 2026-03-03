function generateText() {
    const title = document.getElementById("title").value.trim();
    const subtitle = document.getElementById("subtitle").value.trim();
    const oldPrice = document.getElementById("oldPrice").value.trim();
    const newPrice = document.getElementById("newPrice").value.trim();
    const coupon = document.getElementById("coupon").value.trim();
    const link = document.getElementById("link").value.trim();

    let text = `🔥 *${title}*\n`;

    if (subtitle) {
        text += `_${subtitle}_\n`;
    }

    text += `\nDe R$ ~${oldPrice}~\n`;
    text += `Por R$${newPrice} 🔥\n\n`;

    if (coupon) {
        text += `🏷️ Cupom: ${coupon}\n\n`;
    }

    text += `👉 Compre agora no link:\n\n`;
    text += `🔗 ${link}`;

    document.getElementById("result").value = text;
}

function copyText() {
    const textArea = document.getElementById("result");
    textArea.select();
    textArea.setSelectionRange(0, 99999);
    document.execCommand("copy");
    alert("Texto copiado!");
}

// Cyberpunk: partículas neon animadas no fundo
function cyberpunkParticles() {
    const canvas = document.getElementById('cyberpunk-bg');
    const ctx = canvas.getContext('2d');
    let w = window.innerWidth;
    let h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;

    const colors = ['#ff2a6d', '#00ffe7', '#a259f7', '#ffe600', '#00ff85'];
    const particles = Array.from({length: 60}, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2 + 1.5,
        dx: (Math.random() - 0.5) * 0.7,
        dy: (Math.random() - 0.5) * 0.7,
        color: colors[Math.floor(Math.random() * colors.length)]
    }));

    function draw() {
        ctx.clearRect(0, 0, w, h);
        for (const p of particles) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, 2 * Math.PI);
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 16;
            ctx.fillStyle = p.color;
            ctx.fill();
            ctx.closePath();

            p.x += p.dx;
            p.y += p.dy;

            if (p.x < 0 || p.x > w) p.dx *= -1;
            if (p.y < 0 || p.y > h) p.dy *= -1;
        }
        requestAnimationFrame(draw);
    }
    draw();

    window.addEventListener('resize', () => {
        w = window.innerWidth;
        h = window.innerHeight;
        canvas.width = w;
        canvas.height = h;
    });
}
window.onload = cyberpunkParticles;
