import visitorData from "./data"

export const daily = () => {
    const d = new Date();
    d.setDate(new Date().getDate()-6)
    const a = d.toLocaleDateString("en-US",{
        year:"numeric",
        month:"numeric",
        day:"numeric"
    })
    const filterDate = visitorData.filter((item)=> {
      const formateDate = new Date(item.date).toLocaleDateString("en-US",{
        year:"numeric",
        month:"numeric",
        day:"numeric"
      })
      return formateDate === a; 
    })
    return filterDate.map(item => ({
      date: a,
      delivery: item.total || 0,
      pickup: item.total || 0
    }));
}

export const weekly = () => {
  const today = new Date();
  const endDate = new Date(today);
  endDate.setDate(today.getDate() - 1);
  const startDate = new Date(endDate);
  startDate.setDate(endDate.getDate() - 6); // last 7 days

  const filterWeekly = visitorData.filter((item) => {
    const WeeklyData = new Date(item.date);
    return WeeklyData >= startDate && WeeklyData <= endDate;
  });

  const arr = [];
  let d = new Date(startDate);
  for ( d ; d <= endDate; d.setDate(d.getDate() + 1)) {
    arr.push({
      date: d.toLocaleDateString("en-US", { year: "numeric", month: "numeric", day: "numeric" }),
      total: 0,
      delivery: 0,
      pickup: 0
    });
  }

  for (let i = 0; i < arr.length; i++) {
    const filterTotal = filterWeekly.filter((item) => {
      const ListDate = new Date(item.date).toLocaleDateString("en-US", { year: "numeric", month: "numeric", day: "numeric" });
      return ListDate === arr[i].date;
    });

    const totalSum = filterTotal.reduce((acc, num) => (num.total || 0) + acc, 0);
    arr[i].total = totalSum;
    arr[i].delivery = totalSum;
    arr[i].pickup = totalSum;
  }
  return arr;
};


export const monthly = () => {
  const currentMonth = new Date().getMonth() + 1;
  const previousIndex = (currentMonth - 1 + 12) % 12;
  const previousIndexA = (currentMonth - 2 + 12) % 12;

  const filterMonth = visitorData.filter((item) => {
    const itemMonth = new Date(item.date).getMonth() + 1;
    return (
      itemMonth == currentMonth ||
      itemMonth == previousIndex ||
      itemMonth == previousIndexA
    );
  });

  let newArr = [];
  let StartMonth = new Date();
  StartMonth.setMonth(StartMonth.getMonth() - 2);
  StartMonth.setDate(1);
  let endDate = new Date();

  for (let i = new Date(StartMonth.getTime()); i <= endDate; i.setMonth(i.getMonth() + 1)) {
    newArr.push({
      date: new Date(i).toLocaleString("en-US", { year: "numeric", month: "numeric" }),
      total: 0,
      delivery: 0,
      pickup: 0
    });
  }

  for (let i = 0; i < newArr.length; i++) {
    const filterMonthTotal = filterMonth.filter((item) => {
      const newList = new Date(item.date).toLocaleString("en-US", { year: "numeric", month: "numeric" });
      return newList === newArr[i].date;
    });

    const totalSum = filterMonthTotal.reduce((acc, num) => (num.total || 0) + acc, 0);
    newArr[i].total = totalSum;
    newArr[i].delivery = totalSum;
    newArr[i].pickup = totalSum;
  }
  return newArr;
};


// export const weekly = () => {
//     const today = new Date();
//     const endDate = new Date(today);
//     endDate.setDate(today.getDate()-1);
//     const startDate = new Date(endDate);
//     startDate.setDate(endDate.getDate()-7);
    
//     const filterWeekly = visitorData.filter((item) => {
//       const WeeklyData = new Date(item.date)
//       return WeeklyData >= startDate && WeeklyData <= endDate
//     })

//     const arr = []
//     let d = new Date(startDate)
//     for( d ; d <=endDate ; d.setDate(d.getDate()+1)){
//       arr.push({
//         date:d.toLocaleDateString("en-US",{year:"numeric",month:"numeric",day:"numeric"}),
//         total:0
//       })
//     }

//     for(let i=0 ; i<arr.length ; i++){
//       const filterTotal = filterWeekly.filter((item) => {
//         const ListDate = new Date(item.date).toLocaleDateString("en-US",{year:"numeric",month:"numeric",day:"numeric"})
//         return ListDate === arr[i].date
//       })

//       arr[i].total = filterTotal.reduce((acc,num) => (num.total || 0) + acc ,0)
//     //   arr[i].total = filterTotal.reduce((acc,num) => (num.total || 0) + acc ,0)
//     }
//     return arr;
// }

// export const monthly = () => {
//   const currentMonth = new Date().getMonth()+1;
//   const previousIndex = (currentMonth -1 + 12) % 12
//   const previousIndexA = (currentMonth -2 + 12) % 12
  
//   const filterMonth = visitorData.filter((item)=>{
//     const itemMonth = new Date(item.date).getMonth() + 1;
//     return (
//       itemMonth == currentMonth || itemMonth == previousIndex || itemMonth == previousIndexA
//     )
//   })
  
//   let newArr = []
//   let StartMonth = new Date();
//   StartMonth.setMonth(StartMonth.getMonth()-2);
//   StartMonth.setDate(1);
//   let endDate = new Date();
//   for(let i= new Date(StartMonth.getTime()); i<=endDate; i.setMonth(i.getMonth()+1)) {
//     newArr.push({
//       date: new Date(i).toLocaleString("en-US",{year:"numeric",month:"numeric"}),
//       total:0,
//     //   total:0
//     })
//   }

//   for(let i=0; i<newArr.length; i++){
//     const filterMonthTotal = filterMonth.filter((item)=>{
//       const newList = new Date(item.date).toLocaleString("en-US",{year:"numeric",month:"numeric"})
//       return newList === newArr[i].date
//     })

//     newArr[i].total = filterMonthTotal.reduce((acc,num) => (num.total || 0) + acc ,0)
//     // newArr[i].total = filterMonthTotal.reduce((acc,num) => (num.total || 0) + acc ,0)
//   }
//   return newArr;
// }