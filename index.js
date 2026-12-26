function resizeDropdown(selectElement){  //resizeDroupDown ko call kia

        const selectText = selectElement.options[selectElement.selectedIndex].text // select function ke option select kiye 

        const measurer = document.getElementById('textMeasurer') // text meaurer ko call kiya
        measurer.textContent = selectText // measurer ke andr jo text h uske select text ke pass le gya
 
        const textWidth = measurer.offsetWidth
        selectElement.style.width = (textWidth + 15)+ 'px'
      }

      window.onload = function(){
        resizeDropdown(document.getElementById("dropdown"))
      }

    // background change krne ke liye 

    const myImages = ['gradient-shopping-discount-horizontal-sale-banner_23-2150321996.webp','3000x1200_Veh._CB758794057_.jpg','PC_Hero_Live-phase_ASINs_3000x1200_2._CB758501644_.jpg','online-shopping-background-design-free-vector.jpg'];

      let currentImage = 0;
      
      const newBackground = (document.getElementById("background"))

      function changeBackground(){

        myImages[currentImage]  // yha se background change hoga
        
        newBackground.style.backgroundImage = `url(${myImages[currentImage]})` // background ko change krne ke liye or jb url lgate h js me backstick (``) lgate h 
      }

      const nextButton = document.querySelector(".next")

      nextButton.addEventListener("click", function(){
        currentImage++;

      if (currentImage >= myImages.length) {
        currentImage = 0
      }
      changeBackground()
      })

      changeBackground();
      
      const preButton = document.querySelector(".pre")

      preButton.addEventListener("click", function(){
  currentImage--;
  if (currentImage < 0){
      currentImage = myImages.length - 1;
  }
  changeBackground();
});


   let allBtn = document.getElementById("allBtn");
let sideBar = document.getElementById("sideBar");
let overlay = document.getElementById("overlay");

allBtn.addEventListener("click", function () {
    sideBar.classList.toggle("show");
    overlay.classList.toggle("show");
});

overlay.addEventListener("click", function () {
    sideBar.classList.remove("show");
    overlay.classList.remove("show");
});

// yha se card ready ho rha h 

let heroCard = document.getElementById('first')
let heroCardDiv = document.querySelectorAll('#first div')

const myCardImg = ['https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcSA66JS5JTbOMdytdvjTThMS_oXj86raCMuL9OfI6faCQx8oPVwDENkRyVGl2BxzjRWxibYJNTrB3ie-yVm5VEbm9npHHHlrSsBEf2yJvi1KdiycuS4tic4Og','https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRQfiI_pflg3UVfcb0LIdreTUFlyRzvPB3y6ZueViQ-OQ-vOdSX-D_jwHL4aV5U5gQxInaWHBEF2QphMa-fB2LPRlsfUBpwmktUt4V_Aqu9NOdBFcw9ubemQz90','https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcSQ_hrKkGGx3oJXnvpVQKgSKBrwu-RRAVcAC7K8jUpyq76hPXkEXApNXTHbU3GB_1cIXfpWlRS8s1uzvXKZyt2hbxg_bjKn','https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcR8yKmNz5Ro0PnJEYmBth1bHlDsU1p8kRLM2laDMo2Z__6EBRBsNSVhOerv5CSxciTau-t4yT5io9R1kQYPCJGxF8kwoAcLI5LPYunAyRSCVMaH9SqUgEdb-sKMGlP34pV1v8ic-Q&usqp=CAc']

heroCardDiv.forEach((div, index)=>{
 let newImg = document.createElement('img')
 div.appendChild(newImg)
 newImg.src = myCardImg[index]
})

const myCardName = ['boAt Headphone','Luxury Shoes','Rolex Watch','samsung Laptop']

heroCardDiv.forEach((div, index)=>{
  const newName = document.createElement('span')
  div.appendChild(newName)
  newName.innerText = myCardName[index]
})


let secondHeroCard = document.getElementById('second')
let secondHeroCardDiv = document.querySelectorAll('#second div')

const secondCardImg = ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjdOxbiAwy_gGE_DVIn6H8SGRtfALIlVlfgI-WBftgIg&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJTxrATtmu0FbomLpyJzWKR-QRWUfyQBUTVCUskOkkbw&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-wpIQzg_0Koim7qPox_jM3QioP_Yuh8uBJOwhgMRDaA&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTa8rCJ2Z2MVuALCyqHBa7fcsVayGUUIhsg9TpP15Q8eA&s=10']

secondHeroCardDiv.forEach((div, index)=>{
   let newImg = document.createElement('img')
 div.appendChild(newImg)
 newImg.src = secondCardImg[index]
})

const secondCardName = ['Z900','Ninja H2R','Honda Goldwings','Hayabhusa']

secondHeroCardDiv.forEach((div, index)=>{
  const newName = document.createElement('span')
  div.appendChild(newName)
  newName.innerText = secondCardName[index]
})

const threeCardImg = ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlSGUI7_UkWTZqhZnXGoX_rsYNtsznzzTjJQSGMHYBOw&s','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrqhY8bYswmABA4K33UrAqgj5ueFuw5_mr6mPl5yXyPA&s','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSm4TSm5bAOWiaqzCwioWtvhbFXNVfpui4xnKKYKyzGUQ&s','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyzVV-_h-_BmGmcfJp2HKaN2mdzcwADyXa0y3kYwVzLg&s'];

const threeCardName = ['realme airpods', 'moniter', 'Ipad', 'Speaker']

function cardData(cardId, imgArray, nameArray){
   const card = document.getElementById(cardId)
   const cardDiv = card.querySelectorAll('div')

   cardDiv.forEach((div, index)=>{
   let newImg = document.createElement('img')
 div.appendChild(newImg)
 newImg.src = imgArray[index]

 const newName = document.createElement('span')
  div.appendChild(newName)
  newName.innerText = nameArray[index]
})
}
 cardData("three", threeCardImg, threeCardName);



 const fourCardImg = ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTe3uY03rtcIeaJ9eSlYAyIyCGkVU5BjjXZUROqZXkvWQ&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxbSAjR8u0FOxbDM2y7paG8sGCV3K6we-DEOSeH2edxA&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6kW2OPfthVY1-JBJAlW8afO57ln18NIps9ERFwm9ZtA&s','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWSLVA6ATrKIL6LTOOguhf_k4lrp2qJotHwq4VcMWZPQ&s=10']

 const fourCardName = ['surf excel','wheatfloor','tea & coffee','Huggies']

 cardData("four", fourCardImg, fourCardName );



 const secondfirstCard = ['https://cdn.shopify.com/s/files/1/0587/0531/3990/files/81h6BivA05L._SX522_480x480.jpg?v=1771590206','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdcsmFuCyAVKpiNrWD8j68iPqh0ZK_Y6U20yJyNng35Q&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrgMxN8Q810pkBFkKIT1VSIrvEZMngmLwckoGlVn5WSw&s','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTitjfPRjZnEK-xD0fsxYl522oP38V8QL1DhAOT9a4mg&s=10']

 const secondfirstCardName = ['FOGG','Smoky Perfume','SKKIN perfume','Upsilon perfume']

 cardData("second-first", secondfirstCard, secondfirstCardName)



 const secondSecondCard = ['https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcSuiyoEkpLjErw7aRGRhHOeU0YSFIguDSLNIlr7tN2-QAmL9i5rdbG63kYGD_kdWmH0Ip85kicw9s0KkA7lczpWWSvB0IEhicfwx8k95qwFoj17qkvtVgoP','https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQX4nl-TCU-E1-5ndlHvRvDU9BzMDdIkxjhWoj-HVgru3o5rVzM2s64DSewuh4vMhPfeWW5EdeNTU92LmORjqqYu1Pw7QMPqVy4czjJxRhz086VLPUDr8an','https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRzhssXH86MujW5uazzrt-dhsBfb3fYf6GJErrjSO-U3PVOsyxQmVuhL5Vok6bgNFtzl3IMwFGuIfe7_6ct1JEM7BxIRIhCB5vkRiJxcj39kZabRtXMSFS5','https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQRx3TR5-k65WuubKCNRQy4hb7b9-f49poQYfgbmr4Swl73ttxkTGreBr7TzJ2fkwvKGwcONuoPKprmoe0bFM05e42TtQnRJwBOY4Or1iqQBEPiBtxfoPPKKzo']
 const secondSecondCardName = ['Smart TV Stick','Smart Display','Mobile holder','E-Book Reader']

 cardData("second-second", secondSecondCard, secondSecondCardName)

 const secondThreeCard = ['https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcS6f42VbI16x4pJmAc9HLViTy1vaLBCaZYtJeiN6SQ_GDskw-twhOk4wYF_KwGVXLGWvij4zD7zI8Z-NGmtTETRd7Z84ICgnFcaq95_A6QCRanDAEAVvStXDQ','https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSwPYMSlmYQrZY2lH7yzeIRPkxxwZ3wX4OzjuPzZz2AINaV1iR924f--mh-jR5EOmRll4CcBB2gMptTG2vEbe083yXbM5Qyup-jYM-o1wJi','https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcTecsdSG-rp9nLQ6u-PmByM264-iCZuHq6xggBdeTGrEZDYFxurl-tyed5ybbDCzWphO1XyaxTmGPo6__mTD-W8WWkb14BV4u0t0kNRIG0','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJGKRaK2J4UblIoUi_y1dn-eElik9Y2qqjTxZaReZhNg&s']
const secondThreeCardName = ['Urbano Shirt','Noble Monk Shirt','cb-collbook','shirt']

cardData("second-three", secondThreeCard, secondThreeCardName)


const secondFourCard = ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQv4_8rbYQMXn3AE8LW9ZitERHkMeZZn-6NiCcE2cLG1A&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS38vjZx8hKiekwSAV_gLBsqH42KwqGeI93oZytsTHQNQ&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSiB4kYJwUsRJuGyX_3Pvoi7Bs_Lh5ue9Dc6EN3ro572w&s','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRE1gsP7ItJHmD4LjCCp7GvX1lwiZoDH0eeMre0zoOn1g&s=10']
const secondFourCardName = ['Waterproof Tap','Mixer','IPhone cover','cutter']
 cardData("second-four", secondFourCard, secondFourCardName)


 const threeFirstCard = ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSs5EZJtEGQBpEcCg9C4AzJsWQ0kYNa_w2dIieJ8cKK4w&s','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2QaAd7ONIpF06g6npjVgYr_irsQkiQ1OwvyEtuPle4w&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBBtXPntlrQQmHp3EOlYWoc7w9jJjQGJEaoRor0WmADA&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR1gPyjdu56-x9NOK9OA16ALZT4TV12iAp3rQzeR-_sVQ&s'];
 const threeFirstCardName = ['GetSetNova Digital 10Kg','IONIX Jewellery Scale','Digital Weighing Scale','SKADIOO Weighing scale']
 cardData("three-first", threeFirstCard, threeFirstCardName)


 const threeSecondCard = ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8Badt45S-PxdXd78b3oyc9Il4qjopzXkBbQ1ZCV-06w&s','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYlkB8cmyPORvapcgNiOasJwpoUs0i5TybVY0FboU9Yw&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ7da6lBYejyERcOy-P21V8oMzsB4zNEGkOUYv8Rskzyw&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStssTnqlwnGDk5rB-ljnYhoCQsvOLAby5oimevWoC6Eg&s']
const threeSecondCardName = ['Flameless Electric Lighter','Wazdorf Stainless','Vegetable Peeler','Jet Flame']
cardData("three-second", threeSecondCard, threeSecondCardName)



const threeThreeCard = ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQ_jA0Eexvu7pEap7FOMXXc4MU2OsjmpKXs3pEyV2VPA&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQfxJwAnobbG6i4dbAtfJazjdvxbppSzdITrW1RLqJ4Q&s','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUY_BAY0hC7_rnRuWqnk7N8SM9KNBnfXzDX2kYJvwbew&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTz1AfOrIQ8RBUlA3TExI0rdNsDaDAPrYyTzw2R9YWNmg&s=10']
const threeThreeCardName = ['IONIX sealing','Konvio Neer','Clear Thinking','USHA Air VX']
cardData("three-three",threeThreeCard, threeThreeCardName)


const threeFourCard = ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS9VaDOIeGrSdwoLsMqmVw16Yha_SDE2DNmKxVRJjtreA&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTs9EdN-x0NNS3U0HSE-Kzy7zSSnnQssCTJxr3469Ewrw&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaObxzn7H5ptMtXXnvzI8KLqyyUj4UL5DFy4-D9P30vw&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4XODp1GBCrWoZAP1LUC-V-p250bISLQCGGLGQg8dogQ&s=10']
const threeFourCardName = ['Stalers', 'Copier Paper', 'Note Counting Machine', 'Folding table'] 
cardData("three-four", threeFourCard, threeFourCardName)


const fourFirstCard = ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBsyfVn37CxTgPtIR-s6npF0xhHL23lrlncFj725pH_A&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqyA6PVI2zoi00Q8HbfHAbcCC1IRNmuBWCWffMH07ueQ&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQsrXvul4oSVukGk7NkwFq6y4eg4IfRb-SoeK1fQNDy5w&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqyA6PVI2zoi00Q8HbfHAbcCC1IRNmuBWCWffMH07ueQ&s=10']
const fourFirstCardName = ['Kindle paperwhite','Echo Show','Echo Spot','Echo Show 5']
cardData("four-first", fourFirstCard, fourFirstCardName)


const fourSecondCard = ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTV5wQ5ctiJAmmS3USjtTF__s-7VlF7roEffIb2OkSeUw&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3_s_LHi_6Hskx8oxkchhjOlhW9OXOMPTWm4LXXC_deQ&s','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjXaPAszKj-JbubheH125n_fM9QJGxZw5ymoobmTHzxw&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTursi7gjTxA22L7ijrdyIqmE6gG82jJZ7mkZgJ0ZG19Q&s=10']
const fourSecondCardName = ['pens','Art & crafts','Gifting items','Notebook']
cardData("four-second", fourSecondCard, fourSecondCardName)


const fourThreeCard = ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWaWeGfel7QF0z5Lc0tvkDll0fBpocJuTkdB0-ej0IUQ&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCJf6VPkvHzdo4Ys0TUMG83DIWzdsXJg2CXX5oeSWfCA&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRB2VxEgjbc1zjDe23wVFazZYRKa5g2dgq63YLl8X-ulA&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT24VgxBTSiNxfvkD8HXprnjSVlEfERVitQ47XGxuKlNg&s=10']
const fourThreeCardName = ['Electric ride','Ladder','Table','Wall Watch']
cardData("four-three", fourThreeCard, fourThreeCardName)


const fourFourCard = ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgbZkPdVAgqAn8BDBdAjBWeVaymn86FbC1rqlXxTfE8g&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1FpAeprHanf7KrKIo7kdrnsHToCze6mWU35x6ALYioA&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQeU3jY2RP4K8wVkdOUilMAtl0FYMRPWVqmwgHQ-O4Svw&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_DF4E_Cs33eLM8hb52zaiWiCpiVvs5zYTttcg-9zBHQ&s']
const fourFourCardName = ['Footwear','Wallets','Jewellery','Sneakers']
cardData("four-four", fourFourCard, fourFourCardName)


const fiveFirstCard = ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmWhyOKvvAnO_LAhBsfzrcOjDcQkbqSK-ozQOq6zwjkg&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRF3pbYE0zH8zkmxg-gfhtAf7iq2xJSUB2G9kwAOEUM2w&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVwi-83yZJ7j_UV_0FjwuHlJhBRPBD06tOKQJka3vQCA&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQf8V--UYoKZyzFsUt5lITW38Nd5CFvpiM10szPinDZqA&s=10']
const fiveFirstCardName = ['Dinner Set','Kitchen appliances','Jewellery','Gift Cards']
cardData("five-first", fiveFirstCard, fiveFirstCardName);


const fiveSecondCard = ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTv19Uf8gs6ROQ_kYJyuihtFWOR74CfA4SxhskP_hT2-A&s','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwK08sStFYIVvyh25C4ZrAdaFdFCYkxsrkNFxhpMQN_A&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUVq3sKqFYp1A_Fgr15VhVaK-wTgOy-cwE7c-2n0qLNw&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFIO4YP6BDEmPblVPKLgxnJA2aWX4mUBBD1K10J8Od-Q&s=10'];
const fiveSecondCardName = ['Xiaomi QLED TV','Lumio 9 4K','Samsung QLED','Xiaomi 4K']
cardData("five-second", fiveSecondCard, fiveSecondCardName)


const fiveThreeCard = ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS6e3usZpE0741azJpDk13-bwskakgXubMplq1VLa6xuw&s','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHeWnK2grANQUltA9mNMTeL6lFHpq3e7FAdiwXNYKXBQ&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSP34EWsvsFlaQykhGt4HFT9yW_GVHe0RspTkEv1grAKA&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTyG16Kfl_KvHarBKg1XylbgLyNuLsaEKbDwMnoPE2pFw&s']
const fiveThreeCardName = ['Logitech','HP','Asus','Dell']
cardData("five-three", fiveThreeCard, fiveThreeCardName);


const fiveFourCard = ['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsym06UqniVdIkl8c3VLkN4ggW0MgudZvwNnM7axw85A&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6SO9HZtnDG1CxsKtDNc3cciU7xZBAB3mx4nSG3odB-Q&s','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLasWbi6Jhr3xJgtFAAw_vDV_Kpc6mIzU8ZibWt76HIQ&s=10','https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGhJ_Gd2NSit5pJ8jVfnqF40pI2eWwSIDk03APOvBA9w&s=10']
const fiveFourCardName = ['Truly wireless','Ear headphone','Candle','Mirrorless Camra'];
cardData("five-four", fiveFourCard, fiveFourCardName)

 // location ka kaam start ho rha h yha se   ========== >

let locationBtn = document.getElementById('location');
let userName = document.getElementById('user')

locationBtn.addEventListener('click', ()=>{
  navigator.geolocation.getCurrentPosition((position)=>{
    console.log(position.coords.latitude);
    console.log(position.coords.longitude);
  fetch(`https://nominatim.openstreetmap.org/reverse?lat=${position.coords.latitude}&lon=${position.coords.longitude}&format=json`)
.then(Response => Response.json())
.then(data => {console.log(data)
  let userLocation = document.getElementById('userloct');
userLocation.innerText = data.address.city + " " + data.address.postcode
})
  })
})

userName.innerText = "Deliver to Vansh"

// language ka part start ====== >

let english = document.querySelector(".En");
let hindi = document.querySelector(".Hi");
let telgue = document.querySelector(".Te");
let marathi = document.querySelector(".Ma");
let urdu = document.querySelector(".Ur");

hindi.addEventListener('click', ()=>{
   function findText(node){
  node.childNodes.forEach((child)=>{
    if(child.nodeType === 3){
      allText.push(child.textContent.trim())
     
    }
    else{
      findText(child)
    }
  })
}
const allText = []
 const originalText = []
findText(document.body)     // language ko abhi yhi hold kr rhe h tode time baad contune krenge
console.log(allText)
console.log(originalText)
})


// search functionality is start here

const searchBar = document.getElementById('search')

const searchBarArray = [threeCardName,fourCardName,secondfirstCardName,myCardName,secondCardName,secondSecondCardName,secondThreeCardName,secondFourCardName,threeFirstCardName,threeSecondCardName,threeThreeCardName,threeFourCardName]

const mainSearchBar = searchBarArray.flat()

searchBar.addEventListener('input', ()=>{
   let allCards = document.querySelectorAll('.Product-card')
   console.log(allCards.length);
 let currentValue = searchBar.value;
 const newValue = mainSearchBar.filter((product) => {
    return product.toLowerCase().includes(currentValue.toLowerCase()); 
    console.log(newValue)
})
 
 if(newValue.length > 0){
  allCards.forEach((card)=>{
    let newAllName = card.querySelector('span')
    let allProduct = newAllName.textContent
    if(newValue.includes(allProduct)){
      card.style.display = ""
    }else{
      card.style.display = "none"
    } 
  })
    }else if(newValue.length === 0 ){
      // alert("item is not found")
    }
})


////// =====>>>>   add to cart krne ke liye  ======>>>>>

let AllCart = []

let cartStore = localStorage.getItem("AllCart")

if(cartStore){
    AllCart = JSON.parse(cartStore)
}
let cartButton = document.querySelector('.cart')
let allCards = document.querySelectorAll('.Product-card')
allCards.forEach((card)=>{
  card.addEventListener('click', ()=>{
        let newAllName = card.querySelector('span')
    let allProduct = newAllName.textContent
    const productDetails = document.getElementById('details-box');
    productDetails.style.display = "block"
    productDetails.innerHTML = ""
    let allImg = card.querySelector('img');
    let imgSrc = allImg.src;
    console.log(imgSrc)
    let imgNew = document.createElement('img')
    imgNew.src = imgSrc;
    productDetails.appendChild(imgNew)
    let CardName = document.createElement('h2')
    CardName.textContent = allProduct
    productDetails.appendChild(CardName)

    let closeButton = document.createElement('button')
    closeButton.classList.add('closeBtn')
    productDetails.appendChild(closeButton)
    closeButton.textContent = "X"
    closeButton.addEventListener('click', ()=>{
      productDetails.style.display = "none"
      productDetails.style.color = "black"
    })

    const addToCard = document.createElement('button');
    addToCard.classList.add('addcart')
    productDetails.appendChild(addToCard);
    addToCard.textContent = "Add to Cart";
    addToCard.addEventListener('click',()=>{
      const product = {
        name: allProduct,
         image: imgSrc
      }
      AllCart.push(product)

      let newCart = JSON.stringify(AllCart)              // array ko string me cgange krna
      localStorage.setItem("AllCart", newCart)           // local store me save krte time first me key or second me value dalte h 
      

    })
  })
})
    let cartBox = document.querySelector('.cart-box')
    cartButton.addEventListener('click', ()=>{
      cartBox.style.visibility = 'visible'
      cartBox.innerHTML = ""
      
      AllCart.forEach((product)=>{
      
       let mainDiv = document.createElement('div')
       mainDiv.classList.add('main-cart')
       cartBox.appendChild(mainDiv)

        let newDiv = document.createElement('div')
        newDiv.classList.add('cart-containor')
        let cartImg = document.createElement('img')
        let cartName = document.createElement('span')
        cartImg.src = product.image
        cartName.textContent = product.name
        newDiv.appendChild(cartImg);
        newDiv.appendChild(cartName)
        mainDiv.appendChild(newDiv)

         let numberDiv = document.createElement('div')
         numberDiv.classList.add('number-div')
         mainDiv.appendChild(numberDiv)

          let discrees = document.createElement('button');
      let  increes = document.createElement('button')
      let number = document.createElement('span')
      number.classList.add('number')
      number.textContent = ('1')
      numberDiv.appendChild(number)
      increes.classList.add('cart-increes')
      discrees.classList.add('cart-discrees')
      discrees.textContent = ('-')
      increes.textContent = ('+')
      numberDiv.appendChild(increes);
      numberDiv.appendChild(discrees);

      increes.addEventListener('click',()=>{
      let newNumber = Number(number.textContent) ///                     string ko number me change kiya 
       newNumber =   newNumber + 1
       number.textContent = newNumber
      })
      discrees.addEventListener('click',()=>{
      let newNumber = Number(number.textContent) ///                     string ko number me change kiya 
       if(newNumber > 1){
        newNumber = newNumber - 1
       }
       number.textContent = newNumber
      })
      let lastBtn = document.createElement('button')
      lastBtn.classList.add('last-btn')
      lastBtn.textContent = ('X')
      numberDiv.appendChild(lastBtn)

      lastBtn.addEventListener('click', ()=>{

        AllCart = AllCart.filter((item)=>{
    return item.name !== product.name
})

        let newCart = JSON.stringify(AllCart)
    localStorage.setItem("AllCart", newCart)
    
       mainDiv.remove()
      })
      })
      
      let closeBtn = document.createElement('button');
        closeBtn.classList.add('cart-close')
        closeBtn.textContent = ('X')
        cartBox.appendChild(closeBtn)
        closeBtn.addEventListener('click', ()=>{
          cartBox.style.visibility = 'hidden'
        })
    })