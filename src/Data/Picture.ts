interface picture{
    src:string;
    alt:string;
    names:string;
    Order:number;
    date:Date;
}

const modules=import.meta.glob('../assets/Image/*.{jpg,jpeg,png}', {eager:true})
const Names = ["John Doe", "Jane Smith", "Alice Brown", "Michael Green", "Sarah Johnson", "David Lee"];

function RandomNames<T>(na:T[]) {
    const nameset=Math.floor(Math.random() * na.length);
      return na[nameset];
}


function Randomnumber():number {
    return Math.floor(1000 + Math.random() * 9000)
}

function randomDate():Date{
    const dateget=Math.floor(Math.random() * 30);
    const date=new Date();
     date.setDate(date.getDate()-dateget);
     return date;
} 

export const Pictures:picture[]=Object.values(modules).map((mod,index)=>({
    src:(mod as {default:string}).default,
    alt:`pictures-${index + 1}`,
    names:RandomNames(Names),
    Order:Randomnumber(),
    date:randomDate()
}))