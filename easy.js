
function easyStyle(id,styleArray){

    if(typeof id === 'string'){

        id = [id];
    }

    let length = id.length;

    if(id.length === 0){

        anerror("id lenght is 0");

        return;
    }

    let toReturn = false;

    sameType(id);

    function sameType(array){
        
        let ft = typeof array[0];

        if(ft !== 'string' && ft !== 'object'){

            toReturn = true;

            console.log(array);

            anerror("The first member is not string or object");

            return false;
        }

        let l = array.length;

            for(let i = 0 ; i < l ; i++){

                if(ft !== typeof array[i]){

                    console.log(array);

                    anerror("The typeof all must be " + ft + " not " + typeof array[i] +  " in the above array");

                    toReturn = true;

                    return false;
            }
        }
    }

    if(toReturn === true){

        return;
    }

    sameType(styleArray);

    if(toReturn === true){

        return;
    }

    let totalId = [];
    let toMake = [];
    for(let i = 0 ; i < length ; i++){

        let presentId = id[i];

        if(presentId[0] === '/'){

            let ok = false;
            for(let j = 1 ; j < presentId.length ; j++){

                if(presentId[j] === '/'){

                    if(ok === false){

                        ok = true;
                    }else if(ok === true){

                        ok = false;
                    }
                }
            }

            if(ok === false){

                anerror("/ is only at start : " + id[i]);

                return;
            }

            ok = false;
            for(let j = 1 ; j < presentId.length; j++){

                if(presentId[j] === ' ' || presentId[j] === '.' || presentId[j] ==='+'){

                    ok = true;

                    break;
                }
            }

            if(ok === false){

                anerror("There is no ' ' , '+' , '.' present in : " + id[i]);

                return;
            }

            let theMake = [];
            let inThis = [];
            for(let j = 1 ; j < presentId.length ; j++){
                
                if(presentId[j] === '/'){

                    for(let k = j+1 ; k < presentId.length ; k++){

                        inThis.push(presentId[k]);
                    }

                    inThis = inThis.join('');

                    if(toMake.length === 0){

                        anerror("You have not use correct pattern at id index : " + i);
                    }

                    create(toMake,inThis);

                    break;
                }

                if(presentId[j] === '.' || presentId[j] === ' ' || presentId[j] === '+'){

                    theMake = theMake.join('');

                    toMake.push(theMake);

                    theMake = [];

                    continue;
                }
                
                theMake.push(presentId[j]);
            }
        }else{

            totalId.push(presentId);
        }

        for(let j = 0 ; j < toMake.length ; j++){

            totalId.push(toMake[j]);
        }

        toMake = [];
    }

    function create(id , append){

        if(typeof id === 'string'){

            id = [id];
        }

        if(typeof id === 'object'){
    
            if(id.length > 0){
    
                for(let i = 0 ; i < id.length ; i++){
    
                    const toCreate = document.createElement('div');
                    toCreate.id = id[i];
                
                    const toAppend = document.getElementById(append);
                
                    toAppend.append(toCreate);               
                }
            }
        }else{
    
            const toCreate = document.createElement('div');
            toCreate.id = id;
        
            const toAppend = document.getElementById(append);
        
            toAppend.append(toCreate);
        }
    }

    function style(theId , type , script){
        
        let element = document.getElementById(theId);

        if(type === 'w'){
            element.style.width = script;
        }else if(type === 'h'){
            element.style.height = script;
        }else if(type === 'd'){
            element.style.display = script;
        }else if(type === 'j'){
            element.style.justifyContent = script;
        }else if(type === 'a'){
            element.style.alignItems = script;
        }else if(type === 'tc'){
            element.style.color = script;
        }else if(type === 'cu'){
            element.style.cursor = script;
        }else if(type === 'ba'){
            element.style.backgroundColor = script;
        }else if(type === 'bo'){
            element.style.border = script;
        }else if(type === 'bc'){
            element.style.borderColor = script;
        }else if(type === 'bL'){
            element.style.borderLeft = script;
        }else if(type === 'bR'){
            element.style.borderRight = script;
        }else if(type === 'bT'){
            element.style.borderTop = script;
        }else if(type === 'bB'){
            element.style.borderBottom = script;
        }else if(type === 'br'){
            element.style.borderRadius = script;
        }else if(type === 'tC'){
            element.textContent = script;
        }else if(type === 'tS'){
            element.style.fontSize = script;
        }else if(type === 'tW'){
            element.style.fontWeight = script;
        }else if(type === '/c'){
            element.style.display = 'flex';
            element.style.justifyContent = 'center';
            element.style.alignItems = 'center';
        }else if(type === 'fd'){
            element.style.flexDirection = script;
        }else if(type === 'tlr'){
            element.style.borderTopLeftRadius = script;
        }else if(type === 'trr'){
            element.style.borderTopRightRadius = script;
        }else if(type === 'blr'){
            element.style.borderBottomLeftRadius = script;
        }else if(type === 'brr'){
            element.style.borderBottomRightRadius = script;
        }
    }

    let allStyles = ['w','h','d','j','a','tc','cu','ba','bo','bc','bL','bL','bR','bT','bB','br','tC','tS','tW','/c','fd','tlr','trr','blr','brr','box'];

    for(let i = 0 ; i < styleArray.length ; i++){

        let theStyle;

        if(typeof styleArray[0] === 'string'){

            theStyle = Array.from(styleArray[i]);
            
            if(theStyle === undefined){

                return;
            }

            indexZeroStyle(theStyle);
        }else{

            let indexOfStyle = styleArray.indexOf(styleArray[i]);

            if(indexOfStyle === 0){

                if(typeof styleArray[i] === 'object'){

                    let theObject = Array.from(styleArray[i]);

                    let same_Type = sameType(theObject);

                    if(same_Type === false){

                        return;
                    }

                    for(let j = 0 ; j < theObject.length ; j++){

                        let theStyle = Array.from(theObject[j]);

                        if(theStyle === undefined){

                            return;
                        }

                        indexZeroStyle(theStyle);
                    }
                }
            }else{

                let theObject = Array.from(styleArray[i]);

                let same_Type = sameType(theObject);

                if(same_Type === false){

                    return;
                }

                if(theObject.length === 0 || theObject[0] === ''){

                    continue;
                }

                for(let j = 0 ; j < theObject.length ; j++){

                    let theStyle = Array.from(theObject[j]);

                    let theArray = [];

                    theArray.push(totalId[indexOfStyle - 1]);

                    indexZeroStyle(theStyle,theArray);
                }
            }
        }

        function indexZeroStyle(presentStyle , theId){

            let forArray = [];

            if(theId !== undefined){

                forArray = theId;
            }else{

                forArray = Array.from(totalId);
            }

            if(typeof presentStyle[0] === 'string'){

                let type = '';
    
                function toPush(val){
    
                    let typeArray = [];
    
                    for(let j = 0 ; j < val ; j++){
    
                        typeArray.push(presentStyle[j]);
                    }
    
                    type = typeArray.join('');

                    for(let j = 0 ; j < allStyles.length ; j++){
    
                        if(type === allStyles[j]){
                                
                            let theArray = Array.from(presentStyle);
    
                            let splice = theArray.splice(val , presentStyle.length-1);
    
                            splice = splice.join('');

                            for(let k = 0 ; k < forArray.length ; k++){
    
                                style(forArray[k] , type , splice);
                            }
    
                            return true;
                        }
                    }
                }
    
                for(let k = 3 ; k > 0 ; k--){
    
                    let push = toPush(k);
    
                    if(push === true){
    
                        break;
                    }
                }
            }
        }
    }
}

function anerror(message){

    console.error("ERROR : " + message);

    return;
}

function forEvent(id , styleArray,functionArray){

    function sameType(array){
        
        let ft = typeof array[0];

        if(ft !== 'string' && ft !== 'object'){

            toReturn = true;

            console.log(array);

            anerror("The first member is not string or object");

            return false;
        }

        let l = array.length;

            for(let i = 0 ; i < l ; i++){

                if(ft !== typeof array[i]){

                    console.log(array);

                    anerror("The typeof all must be " + ft + " not " + typeof array[i] +  " in the above array");

                    toReturn = true;

                    return false;
            }
        }

        return true;
    }

    if(typeof id === 'object'){

        let same = sameType(id);

        if(same === false){

            return;
        }
    }

    if(typeof styleArray === 'object'){

        let same = sameType(styleArray);

        if(same === false){

            return;
        }
    }

    for(let i = 0 ; i < id.length ; i++){

        let presentId = Array.from(id[i]);

        if(presentId[0] !== '/'){

            anerror("'/' is not present at the start in " + id[i]);

            return;
        }

        if(presentId[1] === ' ' || presentId[1] === '.'){

            anerror("after '/' there must be a letter not + ' ' or '.' in " + id[i]);

            return;
        }

        let s = 0;

        let theArray = [];
        for(let j = 0 ; j < presentId.length ; j++){

            theArray.push(presentId[j]);

                  if(presentId[j] === '/'){

                    s = s + 1;

            }else if(presentId[j] === ' ' || presentId[j] === '.' || presentId[j] === '/'){

                if(presentId[j + 1] === ' ' || presentId[j + 1] === '.' || presentId[j + 1] === '/' || presentId[j + 1] === undefined){

                    anerror("There must be no '" + presentId[j + 1] + "' after \n'" + theArray.join('') + "' in\n" + id[i]);

                    return;
                }
            }
        }

        if(s > 1){

            anerror("There are two '/' in \n" + id[i] + " \nthere can be only one '/'.");

            return;
        }
    }

    for(let i = 0 ; i < id.length ; i++){

        let presentId = Array.from(id[i]);

        let theEvent = '';
        let theIdArray = [];
        let theOtherIdArray = [];
        let theEventArray = [];
        for(let j = 0 ; j < presentId.length ; j++){

                  if(presentId[j - 1] === '/'){

                toAddEvent(j);

                continue;
            }else if(presentId[j - 1] === ' '){

                toAddId(j);

                continue;
            }else if(presentId[j - 1] === '.'){

                toAddOtherId(j);

                continue;
            }
        }

        let toStop = forStyle(theEvent , theIdArray , theOtherIdArray, i);

        if(toStop === false){

            return;
        }

        function toAddEvent(j){

            for(let i = j ; i < presentId.length; i++){

                if(presentId[i] === ' '){

                    break;
                }

                theEventArray.push(presentId[i]);
            }

            theEvent = theEventArray.join('');
        }

        function toAddId(j){

            let theArray = [];
            for(let i = j ; i < presentId.length ; i++){

                if(presentId[i] === ' ' || presentId[i] === '.'){

                    break;
                }

                theArray.push(presentId[i]);
            }

            theIdArray.push(theArray.join(''));
        }

        function toAddOtherId(j){

            let theArray = [];

            for(let i = j ; i < presentId.length ; i++){

                if(presentId[i] === '.' || presentId[i] === ' '){

                    break;
                }

                theArray.push(presentId[i]);
            }

            theOtherIdArray.push(theArray.join(''));

            console.log("theOtherIdArray : " + theOtherIdArray);
        }
    }

    
    function forStyle(theEvent , allId , otherId , styleIndex){

        let allEvents = ['mouseenter','mouseleave','click'];

        if(theEvent.length === 1){

            let num = Number(theEvent);
            if(num != theEvent){

                theEvent = num;

                console.log(theEvent);
            }
        }else{

            let toCheck = toCheckPresence(theEvent , allEvents);

            if(toCheck === false){

                anerror("Your given event '" + theEvent + "' is not present in allStyles '" + allEvents + "'");

                return false;
            }

            theEvent = [theEvent];
        }

        function toCheckPresence(of , inWhich){

            let theArray = Array.from(inWhich);

            if(typeof of === 'string' && typeof inWhich === 'object'){

                for(let i = 0 ; i < inWhich.length ; i++){

                    if(of === inWhich[i]){

                        return true;
                    }
                }

                return false;
            }
        }

        let theAllStyle = [];
        let theIdStyle = [];
        let theOtherStyle = [];

        toSortStyle();

        function toSortStyle(){

            if(typeof styleArray[0] === 'string'){

                for(let i = 0 ; i < styleArray.length ; i++){

                    let presentStyle = Array.from(styleArray[i]);

                    if(presentStyle[0] === ' '){

                        theAllStyle.push(forSplice(presentStyle , 1 , presentStyle.length - 1));
                    }else if(presentStyle[0] === '.'){

                        theOtherStyle.push(forSplice(presentStyle , 1 , presentStyle.length - 1));
                    }else{

                        theIdStyle.push(presentStyle.join(''));
                    }
                }

                return;
            }

            if(typeof styleArray[0] === 'object'){

                let presentStyle = Array.from(styleArray[styleIndex]);

                for(let i = 0 ; i < presentStyle.length ; i++){

                    let inPresentStyle = Array.from(presentStyle[i]);

                    if(inPresentStyle[0] === ' '){

                        theAllStyle.push(forSplice(inPresentStyle , 1 , inPresentStyle.length - 1));
                    }else if(inPresentStyle[0] === '.'){

                        theOtherStyle.push(forSplice(inPresentStyle , 1 , inPresentStyle.length - 1));
                    }else{

                        theIdStyle.push(inPresentStyle.join(''));
                    }
                }
            }

            function forSplice(array,s,d){

                let theArray = Array.from(array);

                let splice = theArray.splice(s,d);

                return splice.join('');
            }
        }

        for(let i = 0 ; i < theEvent.length ; i++){

            for(let j = 0 ; j < allId.length ; j++){

                let element  = document.getElementById(allId[j]);

                element.addEventListener(theEvent[i],()=>{

                    if(theAllStyle.length === 0){

                        theAllStyle = [''];
                    }

                    if(theIdStyle.length === 0){

                        theIdStyle = [''];
                    }

                    easyStyle(allId[j] , [theAllStyle , theIdStyle]);

                    if(otherId.length !== 0){

                        if(theOtherStyle.length === 0){

                            theOtherStyle = [''];
                        }

                        for(let k = 0 ; k < otherId.length ; k++){

                            easyStyle(otherId[k] , [theOtherStyle])
                        }
                    }

                    if(functionArray !== undefined){
                        
                        let presentFunc = functionArray[styleIndex];

                        if(typeof presentFunc === 'function'){
    
                            presentFunc(allId[j],allId);
                        }
                    }
                })
            }
        }
    }
}