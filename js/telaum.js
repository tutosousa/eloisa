let acertouNiver = false;
let acertouPedido = false;

function conferir(){
   let dataniver =  document.getElementById('niver').value.trim();
    if(dataniver === '26/11'){
     document.getElementById('respostaum').innerHTML = 'certa resposta passe pra proxima';
      acertouNiver = true;
    }else{
        document.getElementById('respostaum').innerHTML = 'errada resposta volte e tente denovo!';
         acertouNiver = false;
         
    }
   
}


function conferirr(){
   let dataniver =  document.getElementById('namor').value.trim();
    if(dataniver === '0605'){
     document.getElementById('respostadoi').innerHTML = 'certa resposta passe pra proxima';
     acertouPedido = true;
    }else{
        document.getElementById('respostadoi').innerHTML = 'errada resposta volte e tente denovo!';
        acertouPedido = false;
    }
    
}
function avancar() {
    if (acertouNiver && acertouPedido) {
        window.location.href = "telanormal.html";
    } else {
        document.getElementById("avancar").disabled = true;
    }
}