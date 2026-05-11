<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>DELTA Key Verification</title>

<link href="https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Mono:wght@400;500&display=swap" rel="stylesheet">

<style>
:root{
    --bg:#0f0f0f;
    --panel:#181818;
    --border:#2a2a2a;
    --text:#ffffff;
    --accent:#ff9500;
    --green:#00d26a;
    --red:#ff3d3d;
}

*{
    margin:0;
    padding:0;
    box-sizing:border-box;
}

body{
    background:var(--bg);
    color:var(--text);
    font-family:'DM Mono', monospace;
    height:100vh;
    display:flex;
    justify-content:center;
    align-items:center;
    overflow:hidden;
}

.bg{
    position:fixed;
    inset:0;
    background:
    radial-gradient(circle at top left, rgba(255,149,0,0.15), transparent 40%),
    radial-gradient(circle at bottom right, rgba(255,149,0,0.08), transparent 40%);
}

.box{
    width:370px;
    background:rgba(24,24,24,0.95);
    border:1px solid var(--border);
    border-radius:20px;
    padding:30px;
    position:relative;
    z-index:2;
    backdrop-filter:blur(15px);
    box-shadow:0 0 40px rgba(0,0,0,0.4);
    animation:show .5s ease;
}

@keyframes show{
    from{
        opacity:0;
        transform:translateY(20px);
    }
    to{
        opacity:1;
        transform:translateY(0);
    }
}

.logo{
    font-family:'Syne', sans-serif;
    font-size:2rem;
    font-weight:800;
    letter-spacing:2px;
    text-align:center;
}

.logo span{
    color:var(--accent);
}

.sub{
    text-align:center;
    color:#999;
    margin-top:8px;
    font-size:0.75rem;
    letter-spacing:2px;
    text-transform:uppercase;
}

.input{
    width:100%;
    margin-top:30px;
    padding:15px;
    border:none;
    border-radius:12px;
    background:#232323;
    color:white;
    outline:none;
    font-size:0.9rem;
    border:1px solid transparent;
    transition:0.2s;
}

.input:focus{
    border-color:var(--accent);
}

.btn{
    width:100%;
    margin-top:15px;
    padding:15px;
    border:none;
    border-radius:12px;
    background:linear-gradient(90deg,#ff9500,#ffb300);
    color:black;
    font-family:'Syne', sans-serif;
    font-weight:800;
    letter-spacing:1px;
    cursor:pointer;
    transition:0.2s;
}

.btn:hover{
    transform:translateY(-2px);
}

.result{
    margin-top:18px;
    text-align:center;
    font-weight:bold;
    min-height:20px;
}

.footer{
    margin-top:25px;
    text-align:center;
    color:#666;
    font-size:0.65rem;
    letter-spacing:2px;
}
</style>
</head>
<body>

<div class="bg"></div>

<div class="box">

    <div class="logo">
        DELT<span>A</span>
    </div>

    <div class="sub">
        KEY VERIFICATION SYSTEM
    </div>

    <input
        type="text"
        id="keyInput"
        class="input"
        placeholder="Pega tu key aquí"
    >

    <button class="btn" onclick="verifyKey()">
        VERIFICAR KEY
    </button>

    <div class="result" id="result"></div>

    <div class="footer">
        SECURE CONNECTION • 2026
    </div>

</div>

<script>
const SERVER = "https://delta-server-gs8s.onrender.com";

async function verifyKey(){

    const input = document.getElementById("keyInput").value.trim();
    const result = document.getElementById("result");

    if(!input){
        result.innerHTML = "⚠ Ingresa una key";
        result.style.color = "#ff9500";
        return;
    }

    result.innerHTML = "Verificando...";
    result.style.color = "white";

    try{

        const response = await fetch(SERVER + "/verify", {
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                key:input
            })
        });

        const data = await response.json();

        if(data.valid === true){

            result.innerHTML = "✅ KEY VÁLIDA";
            result.style.color = "#00d26a";

        }else{

            result.innerHTML = "❌ KEY INVÁLIDA";
            result.style.color = "#ff3d3d";

        }

    }catch(err){

        result.innerHTML = "⚠ No se pudo conectar al servidor";
        result.style.color = "#ff9500";

        console.error(err);
    }
}
</script>

</body>
</html>
