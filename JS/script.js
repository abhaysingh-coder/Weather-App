// alert('Linked')
async function weather(){
     // alert('active')
     let CityName=document.getElementById('city').value;
     let temp=document.getElementById('temp')
     let city=document.getElementById('city_name')
     let humidity=document.getElementById('humidity')
     let wind=document.getElementById('wind')
     let img=document.getElementById('img')
     let bg=document.getElementById('bg')

     // alert(CityName)
     let key='2b0de04c9cfa527dd28161d5f0b724d7';
     const url=`https://api.openweathermap.org/data/2.5/weather?q=${CityName}&appid=${key}&units=metric`
     // alert(url)
     let res= await fetch(url)
     // console.log(res)
     let data=await res.json()
     console.log(data);
     temp.innerHTML=`${data.main.temp}℃` // data['main']['temp']
     city.innerHTML=data.name
     humidity.innerHTML=data.main.humidity
     wind.innerHTML=data.wind.speed

     if(data.weather[0].main=='Clouds'){
          img.setAttribute('src','Images/clouds.png')
          // bg.style.backgroundImage='url(Images/clouds.png)'
     }else if(data.weather[0].main=='Rain'){
          img.setAttribute('src','Images/rain.png')
     }else if(data.weather[0].main=='Snow'){
          img.setAttribute('src','Images/snow.png')
     }
     // console.log(city);
          
}

// https://api.openweathermap.org/data/2.5/weather?q=Lucknow&appid=2b0de04c9cfa527dd28161d5f0b724d7