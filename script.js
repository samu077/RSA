let primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101, 103, 107, 109, 113, 127, 131, 137, 139, 149, 151, 157, 163, 167, 173, 179, 181, 191,
    193, 197, 199, 211, 223, 227, 229, 233, 239, 241, 251, 257, 263, 269, 271, 277, 281, 283, 293, 307, 311, 313, 317, 331, 337, 347, 349, 353, 359, 367, 373, 379, 383, 389, 397, 401, 409, 419, 421, 431,
    433, 439, 443, 449, 457, 461, 463, 467, 479, 487, 491, 499, 503, 509, 521, 523, 541, 547, 557, 563, 569, 571, 577, 587, 593, 599, 601, 607, 613, 617, 619, 631, 641, 643, 647, 653, 659, 661, 673, 677,
    683, 691, 701, 709, 719, 727, 733, 739, 743, 751, 757, 761, 769, 773, 787, 797, 809, 811, 821, 823, 827, 829, 839, 853, 857, 859, 863, 877, 881, 883, 887, 907, 911, 919, 929, 937, 941, 947, 953, 967,
    971, 977, 983, 991, 997];

const lunghezzaArray = primes.length;

const x = Math.floor(Math.random() * lunghezzaArray);
const y = Math.floor(Math.random() * lunghezzaArray);

let p 
let q 
let N 
let v
let Npub 
let Npriv

function GeneraChiavi() {
    p = primes[x]
    q = primes[y]
    N = p * q;
    v = ((p - 1) * (q - 1))
    Npub = 1;
    Npriv = 2;
    function MCD(a, b) {
        while (b !== 0) {
            let temp = b;
            b = a % b;
            a = temp;
        }
        return a;
    }

    // calcolo Npriv con formula 1<e<v, così da non trovare fattore in comune, uso MCD
    while (MCD(Npriv, v) !== 1) {
        Npriv++;
    }
    //calcolo Npub, tramite delle prove la moltiplicazione
    while ((Npriv * Npub) % v !== 1) {
        Npub++;
    }

    document.getElementsByClassName("showText").item(0).innerHTML =
    "p = "+p+"<br>q = "+q+"<br>N = "+N+"<br>v = "+v+"<br>Chiave pubblica(Npub,n): (" + Npub + "," + N + ")" +"<br>Chiave privata(Npriv,n): (" + Npriv + "," + N + ")" 
}

let h1;
let h2
let firmaDigitale;


function FirmaMessaggio() {
    h1 = 2;
    h2 = 1;
    let messaggio = document.getElementById("tMessaggioFirmare").value;

    console.log(messaggio)

    for (let i = 0; i < messaggio.length; i++) {

        h1 = (h1 * 31 * messaggio.charCodeAt(i)) % 1000000
        h2 = (h2 * 156 * messaggio.charCodeAt(i)) % 1000000
    }

    let hash = (h1 ^ h2) % 10000

    firmaDigitale = ((BigInt(hash) ** BigInt(Npriv)) % BigInt(N))

    document.getElementById("tMessaggioRicevuto").value = messaggio;

    document.getElementById("tFirma").value = firmaDigitale;

    document.getElementsByClassName("showText").item(1).innerHTML =
    "Messaggio originale: " +messaggio + "<br>Impronta(hash): "+hash+"<br>Firma digitale (hash^Npub mod n):" + firmaDigitale
}

function verificaFirma() {
    h1 = 2;
    h2 = 1;

    let messaggio = document.getElementById("tMessaggioRicevuto").value;
    console.log(messaggio)

    for (let i = 0; i < messaggio.length; i++) {

        h1 = (h1 * 31 * messaggio.charCodeAt(i)) % 1000000
        h2 = (h2 * 156 * messaggio.charCodeAt(i)) % 1000000
    }

    let hash = (h1 ^ h2) % 10000
    let hashDec = Number(((BigInt(firmaDigitale) ** BigInt(Npub)) % BigInt(N)))

    let div =document.getElementsByClassName("showText").item(2);
    if (hash == hashDec) {
        div.innerHTML ="Hash ricalcolato: " +hash + "<br>Hash decrittato dalla firma: "+hashDec+"<br><br>✅ Firma valida il messaggio è autenticoto e integro"
    }
    else {
         div.innerHTML ="Hash ricalcolato: " +hash + "<br>Hash decrittato dalla firma: "+hashDec+"<br><br>❌ Firma NON valida: messaggio o firma alterati"
    }
    
}














