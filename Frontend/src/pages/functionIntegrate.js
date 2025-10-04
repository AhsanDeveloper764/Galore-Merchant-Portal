import visitorData from "./data";
import dayjs from "dayjs";

export const daily = () => {
  const d = new Date();
  d.setDate(new Date().getDate() - 6);

  const targetDate = dayjs(d).format("YYYY-MM-DD");
  const filterDate = visitorData.filter((item) => {
  // Compare only date part
    return dayjs(item.date).format("YYYY-MM-DD") === targetDate;
  });
  // Return with time format
  return filterDate.map((item) => ({
    date: dayjs(item.date).format("HH:mm:ss"), // ✅ only time
    total: item.total,
  }));
};

export const weekly = () => {
    const today = new Date();
    const endDate = new Date(today);
    endDate.setDate(today.getDate()-1);
    const startDate = new Date(endDate);
    startDate.setDate(endDate.getDate()-7);
      // console.log("Today Date",today);
      // console.log("End Date",endDate);
      // console.log("Start  Date",startDate);
    
    const filterWeekly = visitorData.filter((item) => {
      const WeeklyData = new Date(item.date)
      return WeeklyData >= startDate && WeeklyData <= endDate
    })
    // console.log("Weekly Data",filterWeekly);

    const arr = []
    let d = new Date(startDate)
    for( d ; d <=endDate ; d.setDate(d.getDate()+1)){
      arr.push({
        date:d.toLocaleDateString("en-US",{
        year:"numeric",
        month:"numeric",
        day:"numeric",
      }),
      total:0
    })
}
    // console.log(arr);

    for(let i=0 ; i<arr.length ; i++){
      const filterTotal = filterWeekly.filter((item) => {
        const ListDate = new Date(item.date).toLocaleDateString("en-US",{
          year:"numeric",
          month:"numeric",
          day:"numeric",
        })
        return ListDate === arr[i].date
      })
      // console.log("filterTotal",filterTotal);

      const totalFilter = filterTotal.reduce((acc,num) => num.total + acc ,0)
      arr[i].total = totalFilter;
    }
    return arr;
    // console.log("arr",arr);
}

export const monthly = () => {
  const currentMonth = new Date().getMonth()+1;  //ye current month derha hay lekin month kee counting javascript ma 0 say startt hoti hay isliye +1 kra hay
  const previousIndex = (currentMonth -1 + 12) % 12
  const previousIndexA = (currentMonth -2 + 12) % 12
  // console.log("Cuurent  Month",currentMonth);
  // console.log("Previous Month",previousIndex);
  // console.log("Previous Month",previousIndexA);
  const filterMonth = visitorData.filter((item)=>{
    const itemMonth = new Date(item.date).getMonth() + 1;
    return (
      itemMonth == currentMonth || itemMonth == previousIndex || itemMonth == previousIndexA
    )
  })
  // console.log("FilterMonthly",filterMonth);
  
  let newArr = []
  let StartMonth = new Date();
  StartMonth.setMonth(StartMonth.getMonth()-2);
  StartMonth.setDate(1);  //first date say month start hoga
  let endDate = new Date();
  for(let i= new Date(StartMonth.getTime()); i<=endDate; i.setMonth(i.getMonth()+1)) {
    newArr.push({
      date: new Date(i).toLocaleString("en-US",{
        year:"numeric",
        month:"numeric",
      }),
      total:0
    })
  }
  // console.log("arr",newArr);

  for(let i=0; i<newArr.length; i++){
    const filterMonthTotal = filterMonth.filter((item)=>{
      const newList = new Date(item.date).toLocaleString("en-US",{
        year:"numeric",
        month:"numeric",
      })
      return newList === newArr[i].date
    })
    // console.log("filterMonthTotal",filterMonthTotal);

    const MonthTotal = filterMonthTotal.reduce((acc,num) => num.total + acc ,0)
    // console.log("MonthTotal",MonthTotal);
    newArr[i].total = MonthTotal
    
  }
  return newArr;
//   console.log("newArr",newArr);
}