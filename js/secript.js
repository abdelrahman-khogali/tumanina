
const cities ={
 SA:['Riyadh','Al Qaşīm','Makkah al Mukarramah'],
 SD:['Al Kharţūm','	Al Jazīrah','Al Baḩr al Aḩmar','Al Qaḑārif','An Nīl al Abyaḑ','	An Nīl al Azraq','Ash Shamālīyah','Gharb Dārfūr','Gharb Kurdufān','Janūb Dārfūr','Janūb Kurdufān','Kassalā'],
 EG:['Al Qāhirah','	Al Fayyūm','	Al Jīzah','Sūhāj','Qinā','Aswān'],
}


let contry = document.getElementById('country');
let city =document.getElementById('city');





function getTimeSala(country,citys){
    fetch(`https://api.aladhan.com/v1/timingsByCity?country=${country}&city=${citys}`)
.then((response) => response.json())
.then(response =>{
console.log(response)  

document.querySelector(".month").innerHTML = response.data.date.readable;
//--------------------------------------------------------------------------------
document.querySelector(".fajer").innerHTML = response.data.timings.Fajr;
document.querySelector(".shrog").innerHTML = response.data.timings.Sunrise;
document.querySelector(".dhour").innerHTML = response.data.timings.Dhuhr;
document.querySelector(".aser").innerHTML = response.data.timings.Asr;
document.querySelector(".magreb").innerHTML = response.data.timings.Maghrib;
document.querySelector(".eshaa").innerHTML = response.data.timings.Isha;
})

}

getTimeSala("Riyadh")
document.querySelector(".timezone").innerHTML = "Riyadh" ;

contry.addEventListener('change',function(){
  let selectContry = this.value;
  let selectCity = cities[selectContry] || [];
  city.innerHTML = `<option value = "">اختار المدينة</option>`;

  selectCity.forEach(ele => {
    const option = document.createElement('option');
    option.value = ele;
    option.textContent = ele;
    city.appendChild(option);
  });
  city.addEventListener('change',function(){
    const cites = this.value
      document.querySelector(".timezone").innerHTML = cites
 getTimeSala(selectContry,cites)
       
  })

   

})










const deg = 6;
const hr = document.querySelector('#hr'); 
const mn = document.querySelector('#mn'); 
const sc = document.querySelector('#sc'); 

setInterval(() => {
    let day = new Date()
    let hh = day.getHours() * 30;
    let mm = day.getMinutes() * deg;
    let ss = day.getSeconds() * deg;

    hr.style.transform = `rotateZ(${(hh)+(mm/12)}deg)`;
    mn.style.transform = `rotateZ(${mm}deg)`;
    sc.style.transform = `rotateZ(${ss}deg)`;
});






















//-----------------------------------------------------------------------------------------------------------

