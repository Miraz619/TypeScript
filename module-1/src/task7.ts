


const Colors={
    Primary: 'RED',
    Secondary: 'BLUE'
}as const;



const setColor =(C: typeof Colors[keyof typeof Colors]) => {

      return true;
}




const re=setColor(Colors.Primary);