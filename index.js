let arr = [
    {
        url: "https://tse4.mm.bing.net/th/id/OIP.tipl9F4pCSNIM4ml5MPTdwHaEK?pid=Api&P=0&h=180",
        text:"Amazon"
    },
    {
        url: "https://tse2.mm.bing.net/th/id/OIP.idB_-eo5pNgOG8Ker3jEpgHaEK?pid=Api&P=0&h=180",
        text:"Flipkart"
    },
    {
        url: "https://tse4.mm.bing.net/th/id/OIP.lXaB8OFHedMo_cODC9NiiwHaE8?pid=Api&P=0&h=180",
        text:"Microsoft"
    },
    {
        url: "https://tse1.mm.bing.net/th/id/OIP.wzBHdSrRP0ViofI-3jb_2AHaDt?pid=Api&P=0&h=180",
        text:"Apple"
    },
    {
        url: "https://talkingbiznews.com/wp-content/uploads/2020/07/google22-1260x840-1.jpg",
        text:"google"
    }
]

let image = document.getElementById("image");
let text = document.getElementById("text");
let input = document.getElementById("input");
let predict = document.getElementById("predict");

let count=0;

function startBtn(){
    if(input.value==""){
        alert("Invalid Username.")
        return
    }
    let time = setInterval(function(){
        let random = Math.ceil(Math.random()*arr.length-1)
        image.src=arr[random].url;
        text.textContent=arr[random].text;
        count++;
        if(count==50){
            clearInterval(time);
            count=0;
            predict.textContent=input.value+" got placed in "+arr[random].text
            input.value="";
        }
    },100)
}