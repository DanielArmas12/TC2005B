/*
 * Functions to determine the next day after a given date
 *
 * Gilberto Echeverria
 * 2025-02-10
 */

function isLeap(year) {
    if ((year% 4==0 && year%100 !=0) || (year%400==0)) {
        return true;
    }
    else{
        return false;
    }
}

function monthDays(month, year) {
    if(month==2){
        if(isLeap(year)){
            return 29;
        }
        else{
            return 28;
        }
    }
    else if(month==4 || month==6 || month==9 || month==11){
        return 30;
    }
    else{
        return 31;
    }
}

function nextDay(day, month, year) {
    let years= isLeap(year);
    let days = monthDays(month, year);
    if(day==days){
        day=1;
        month++;
        if(month==13){
            month=1;
            year++;
        }
    }
    else{
        day++;
    } 
    return [day,month,year];
}

export {isLeap,monthDays,nextDay };

