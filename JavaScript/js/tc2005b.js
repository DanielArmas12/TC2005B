/*
 * Example functions to practice JavaScript
 *
 * Gilberto Echeverria
 * 2025-02-12
 */

"use strict";

function firstNonRepeating(str){
    //create an empty array
    const candidate=[];
    //Check every character in the string
    for (let i=0; i<str.length; i++){
        //Compare against the candidates
        let found=false;
        for(let cand of candidate){
            if (cand.char==str[i]){
                cand.count +=1;
                found=true;

            }
        }
        if(!found){
            candidate.push({char: str[i], count: 1});
        }
    }

    console.log(candidate);

    //Look for the first char that appered only once
    for (let index in candidate){
        if(candidate[index].count==1){
            return candidate[index].char;
        }
    }
}

function bubbleSort(list=[]){
    for(let i=0; i<list.length-1; i++){
        for(let j=i+1; j<list.length; j++){
            if(list[i]>list[j]){
                let temp=list[i];
                list[i]=list[j];
                list[j]=temp;
            }
        
    }
}
return list;
}

function invertArray(list=[]){
    let listNueva=[];
    for(let i=list.length-1; i>=0; i--){
        listNueva.push(list[i]);
    }
return listNueva;

}

function invertArrayInplace(list=[]){
    for(let i=0; i<list.length/2; i++){
        let temp=list[i];
        list[i]=list[list.length-1-i];
        list[list.length-1-i]=temp;
    }
    return list;
}

function capitalize(str){
    let strFinal="";
    for(let i=0; i<str.length; i++){
        if(i==0 ||str[i-1]==" "){
            strFinal+=str[i].toUpperCase();
        }
        else{
            strFinal+=str[i];
        }
    }
    return strFinal;
}

function mcd(x,y){
    if(x==0 && y==0){
        return 0;
    }
    let listX=[];
    let listY=[];
    for(let i=1; i<=x; i++){
        if(x%i==0){
            listX.push(i);
        }
    }
    for(let j=1; j<=y; j++){
        if(y%j==0){
            listY.push(j);
        }
    }
    let mcd=1;
    for(let k=0; k<listX.length; k++){
        if(listY.includes(listX[k])){
            mcd=listX[k];
        }
    }
return mcd;
}

function hackerSpeak(str){
    let strFinal="";
    for(let i=0; i<str.length; i++){
        if(str[i]=="a"){
            strFinal+="4";
        }
        else if(str[i]=="s"){
            strFinal+="5";
        }
        else if(str[i]=="o"){
            strFinal+="0";
        }
        else if(str[i]=="i"){
            strFinal+="1";
        }
        else if(str[i]=="e"){
            strFinal+="3";
        }
        else if(str[i]=="o"){
            strFinal+="0";
        }
        else{
            strFinal+=str[i];
        }
    }
return strFinal;
}

function factorize(x){
    if(x==0){
        return [];
    }
    let list=[];
    for(let i=1; i<=x; i++){
        if(x%i==0){
            list.push(i);
        }
    }
    return list;
}

function deduplicate(list=[]){
    let listFinal=[];
    for(let i=0; i<list.length; i++){
        if(listFinal.includes(list[i])){

        }
        else{
            listFinal.push(list[i]);
        }
    }
    return listFinal;
}

function findShortestString(list=[]){
    if(list.length==0){
        return 0;
    }
    let cont=list[0].length;
    for(let i=1; i<list.length; i++){
        if(list[i].length<cont){
            cont=list[i].length;
        }
    }
return cont;
}

function isPalindrome(list=[]){
    for(let i=0; i<list.length/2; i++){
        if(list[i]!=list[list.length-1-i]){
            return false;
        }
    }
    return true;
}
export {
    firstNonRepeating,
    bubbleSort,
    invertArray,
    invertArrayInplace,
    capitalize,
    mcd,
    hackerSpeak,
    factorize,
    deduplicate,
    findShortestString,
    isPalindrome,
/*
    sortStrings,
    stats,
    popularString,
    isPowerOf2,
    sortDescending,
    */
};
