
easyStyle(['main'],['w100vw','h100vh','/c']);

easyStyle(['/center /main'],['w32.4vw','h32.4vw','/c']);

easyStyle(['/one two three /center'],['w12.4vw','h32.4vw','/c','fdcolumn']);

easyStyle(['/0 1 2 /one','/3 4 5 /two','/6 7 8 /three'],[['w10.4vw','h10.4vw','bo0.3vw solid black']]);

forEvent(['/mouseenter 0 1 2 3 4 5 6 7 8','/mouseleave 0 1 2 3 4 5 6 7 8'],[['bared','/c','tS5vw','tW600'],['bawhite','tcblack']]);

let player = 'O';
let array = Array(9).fill(null);
forEvent(['/click 0 1 2 3 4 5 6 7 8'],['bared','tcwhite'],[(id,theIdArray)=>{

    let element = document.getElementById(id);

    if(element.textContent === ''){

        if(player === 'O'){

            player = 'X';
        }else{

            player = 'O';
        }

        element.textContent = player;

        array[Number(id)] = player;

        console.log(array)
    }

    let anDelay = 0;
    for(let i = Number(id) + 1 ; i < 9 ; i++){

        setTimeout(()=>{

            easyStyle([theIdArray[i]],['bablue','tcwhite']);
        },anDelay * 50);
        anDelay = anDelay + 1;
    }

    let delay = 0;
    for(let i = Number(id)-1 ; i > -1 ; i--){

        setTimeout(()=>{

            easyStyle([theIdArray[i]],['bablue','tcwhite']);
        },delay * 50);

        delay = delay + 1;
    }

    let thisDelay = 0;

    if(delay > anDelay){

        thisDelay = delay;
    }else{

        thisDelay = anDelay;
    }

    setTimeout(()=>{

        for(let i = 0 ; i < 9 ; i++){

            easyStyle([theIdArray[i]],['bawhite','tcblack']);
        }

        let theArray = [[0,1,2],[0,3,6],[3,4,5],[6,7,8],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

        for(let i = 0 ; i < 8 ; i++){

            let inArray = theArray[i];

            if(array[inArray[0]] !== null && array[inArray[0]] === array[inArray[1]] && array[inArray[1]] === array[inArray[2]]){

                let forDelay = 0;
                for(let j = 3 ; j > -1 ; j--){

                    let theplace = inArray[j];

                    console.log(theIdArray)

                    console.log(theIdArray[theplace],theplace);

                    setTimeout(()=>{

                        easyStyle([theIdArray[theplace]],['bagreen','tcwhite']);
                    },forDelay * 50);

                    forDelay = forDelay + 1;
                }

                continue;
            }else{

                console.log('no');
            }
        }

    },thisDelay * 100);
}]);