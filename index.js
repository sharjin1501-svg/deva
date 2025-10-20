 
     let score=JSON.parse(localStorage.getItem('score'))||{wins:0,loses:0,ties:0};
     
     rocky();
 
     function rocky(){
        let results=document.querySelector('.result');
        results.innerHTML=`wins:${score.wins}.loses:${score.loses}.ties:${score.ties}`
    }
    
     
 
     function game(yourmove){
         let computermove = computerpick();
         let result=''
 
         if(yourmove==='rock'){
             if(computermove==='scissor'){
                 result ='you win.';
             }
            else if(computermove==='paper'){
                 result ='you lose.';
             }
             else if(computermove==='rock'){
                 result ='tie.';
             }
 
         }
         if(yourmove==='paper'){
             if(computermove==='scissor'){
                 result ='you lose.';
             }
            else if(computermove==='paper'){
                 result ='tie.';
             }
             else if(computermove==='rock'){
                 result ='you win.';
             }
 
         }
         if(yourmove==='scissor'){
             if(computermove==='paper'){
                 result ='you win.';
             }
            else if(computermove==='rock'){
                 result ='you lose.';
             }
             else if(computermove==='scissor'){
                 result ='tie.';
             }
 
         }
 
         if(result==='you win.'){
             score.wins++;
         }
         else if(result==='you lose.'){
             score.loses++;
         }
         else if(result==='tie.'){
             score.ties++;
         }
 
         localStorage.setItem('score',JSON.stringify(score));
 
        rocky();
         
        let finals=document.querySelector('.final');
        finals=finals.innerHTML=`${result}`;
 
        let checks=document.querySelector('.check')
        checks=checks.innerHTML=`you  <img src="${yourmove}-emoji.png" class="kick" > - <img class="kick" src="${computermove}-emoji.png"> computermove`;
          
 
        
     }
     
     function computerpick(){
         const randomnumber=Math.random();
         let computermove='';
         if(randomnumber>0 && randomnumber<1/3){
             computermove='rock';
         }
         else if(randomnumber>1/3 && randomnumber<2/3){
             computermove='paper';
         }
         else if(randomnumber>2/3 && randomnumber<1){
             computermove='scissor';
         }
         console.log(computermove);
         return computermove;
         
     }
     let id;
     let is=false

function autoplay(){
    if(!is){
   id= setInterval(function(yourmove){
        yourmove=computerpick()
        game(yourmove);

    },1000)
     is=true;}
    else{clearInterval(id);
        is=false;
    }
}

document.addEventListener('keydown',(Event)=>{
    if(Event.key==='r'){
        game('rock');}
    else if(Event.key==='s'){
        game('scissor')
    }else if(Event.key==='r'){
        game('paper')
    }else if(Event.key==='Enter'){
        autoplay();
    }else if(Event.key===' '){
        score={wins:0,ties:0,loses:0}
        localStorage.removeItem('score') ,rocky();
    }
    console.log(Event.key);
    
})


document.querySelector('.reset').addEventListener('click',()=>{
    document.querySelector('.confirm').innerHTML=`Are you want to 
       reset the score. <button class="yes ">YES</button>
       <button class="no ">NO</button>`;



       
document.querySelector('.yes').addEventListener('click',()=>{
    document.querySelector('.confirm').innerHTML='';
    score={wins:0,ties:0,loses:0}
        localStorage.removeItem('score') ,rocky();

})
document.querySelector('.no').addEventListener('click',()=>{
    document.querySelector('.confirm').innerHTML='';})

})
