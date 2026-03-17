const cells = document.querySelectorAll('.cell')
const h3 = document.querySelector('.h3')
const X = document.querySelector('#X')
const O = document.querySelector('#O')
const restartbtn = document.querySelector('.restartbtn')
// //initialize var for the game


const inputcells = ['','','',
                    '','','',
                    '','','']

                    

// Array of win conditions

const winconditions = [[0,1,2],[3,4,5],[6,7,8],  //rows
                       [0,3,6],[1,4,7],[2,5,8], //columns
                       [0,4,8],[2,4,6] //diagonals
]    

let player = 'X'
let isgamestart = false
let isgamepause = false

cells.forEach((cell,index)=>{
    cell.addEventListener('click',()=> tapcell(cell,index))
})

function tapcell(cell,index){
    // declaring start
    if(cell.textContent =='' && !isgamepause)
        {
        isgamestart=true
        updatecell(cell,index)
        if(!checkwiner()){
            changeplayer()
            randompick()
        }
    }
}

function updatecell(cell,index){
    cell.textContent =player
    inputcells[index]=player;
    console.log(inputcells);
    
    cell.style.color = (player=='X')?'rgb(48, 84, 110)':'rgba(128, 0, 96, 0.775)'
}

function changeplayer(){
    player =(player =='X')?'O':'X'
}
// computer player move
function randompick(){
    isgamepause =true
    setTimeout(() => {
        let randomval;
        do{
            randomval =Math.floor(Math.random()*inputcells.length)
        }while(inputcells[randomval]!='')
            //update cell with computer move

            updatecell(cells[randomval],randomval)
            //chk if computer won
            if(!checkwiner()){
                changeplayer()

                isgamepause= false
                return
            }
            player=(player=='X')?'O':'X';
    }, 1000);

}
function checkwiner(){
    for(let [a,b,c] of winconditions){
        console.log(a,b,c);
        
      if(inputcells[a]==player &&
        inputcells[b]==player &&
        inputcells[c]==player){
            declarewiner([a,b,c])
            return true
        }
    }
    // for draw game
    if(inputcells.every(cell=>cell!='')){
        declaredraw()
        return true;
    }

    
}
function declarewiner(winindices){
    h3.textContent =`${player} Win`
    isgamepause=true

    winindices.forEach((index)=>{
        cells[index].style.backgroundColor ='black';
    })
    restartbtn.style.visibility='visible'

}
function declaredraw(){
    h3.textContent='Draw!';
    isgamepause=true;
    restartbtn.style.visibility='visible'
}
function selectplayer(select){
    //chk not game start
    if(!isgamestart){
        //override player
       player=select
     X.classList.remove('active-player')
     O.classList.remove('active-player')
     if(select =='X'){
        X.classList.add('active-player')

     }
     else{
        O.classList.add('active-player')
     }

}}
X.addEventListener('click',()=>selectplayer('X'))
O.addEventListener('click',()=>selectplayer('O'))
restartbtn.addEventListener('click',()=>{
    restartbtn.style.visibility ='hidden'
    inputcells.fill('')
    cells.forEach((cell)=>{
        cell.textContent=''
        cell.style.backgroundColor=''

    })
    isgamepause = false
    isgamestart =false
    h3.textContent= 'choose'
})

