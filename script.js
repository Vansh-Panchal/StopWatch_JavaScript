let minutes = document.getElementById("min");
let seconds = document.getElementById("sec");
let minisec = document.getElementById("minisec");

let stop = document.getElementById("btn1");
let start = document.getElementById("btn2");
let reset = document.getElementById("btn3");

let min = 0;
let sec = 0;
let msec = 0;
let timerid = null;

start.addEventListener(('click'),()=>{
    start.style.backgroundColor = 'purple';
    stop.style.backgroundColor = 'red';
    reset.style.backgroundColor = 'yellow';
    if(timerid !== null)
    {
        clearInterval(timerid);
    }
   timerid = setInterval(()=>{
    startTimer();
   },10)

})
stop.addEventListener(('click'),()=>{
    stop.style.backgroundColor = 'purple';
    start.style.backgroundColor = 'green';
    reset.style.backgroundColor = 'yellow';
    console.log(clearInterval(timerid));
})
reset.addEventListener(('click'),()=>{
    start.style.backgroundColor = 'green';
    stop.style.backgroundColor = 'red';
    reset.style.backgroundColor = 'purple';
    console.log(clearInterval(timerid));
    minutes.innerHTML = "00";
    seconds.innerHTML = "00";
    minisec.innerHTML = "00";
    min = 0;
    msec = 0;
    sec = 0;
    // if(timerid !== null)
    //     {
    //         clearInterval(timerid);
    //     }
    //    timerid = setInterval(()=>{
    //     startTimer();
    //    },10)
    
})

function startTimer(){
    
    msec++;
    saveData();
        minisec.innerHTML = msec;
        if(msec == 100)
        {
            msec = 0;
            sec++;
            if(sec < 10)
            {
                seconds.innerHTML = "0" + sec;
                saveData();
            }
            else{
                seconds.innerHTML = sec;
                saveData();
            }
            // seconds.innerHTML = sec<10?"0":"" + sec;
            if(sec == 60)
            {
                min++;
                if(min < 10)
                    {
                        minutes.innerHTML = "0" + min;
                        saveData();
                    }
                    else{
                        minutes.innerHTML = min;
                        saveData();
                    }
                // minutes.innerHTML = min;
            }

        }
}

function saveData(){
    localStorage.setItem("data1",minutes);
    localStorage.setItem("data2",seconds);
    localStorage.setItem("data3",minisec);
}