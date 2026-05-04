import coffee from '/src/assets/imgs/coffeeBean.png'
import shop from '/src/assets/imgs/shop.png'
import bag from '/src/assets/imgs/bag.png'
import map from '/src/assets/imgs/map.png'
import drink from '/src/assets/imgs/drink.png'
import harvest from '/src/assets/imgs/roast.png'
import spresso from '/src/assets/imgs/spresso.png'
import roast from '/src/assets/imgs/roastBuna.png'
import grind from '/src/assets/imgs/grind.png'
import boil from '/src/assets/imgs/boil.png'
import pouch1 from '/src/assets/imgs/pouch1.jpg'
import pouch2 from '/src/assets/imgs/pouch2.jpg'
import pouch8 from '/src/assets/imgs/pouch8.jpg'
import pouch4 from '/src/assets/imgs/pouch4.jpg'
import pouch5 from '/src/assets/imgs/pouch6.jpg'
import pouch6 from '/src/assets/imgs/pouch7.jpg'

export const links=[
    {
        name:"Shop",
        link:'#shop'
    },
    {   
        name:'Culture',
        link:'#culture'
    },{
        name:'About',
        link:'#about'
    },{
        name:'Contact',
        link:'#contact'
    }
]
export const products=[
    {
        title:'Coffee Bean Types',
        amount:100,
        sign:'+',
        img:coffee
    },
    {
        title:'Coffee Shops',
        amount:500,
        sign:'+',
        img:shop

    },
    {
        title:'Products Delivered',
        amount:250,
        sign:'+',
        img:bag
    },
    {
        title:'Harvest Locations',
        amount:300,
        sign:'+',
        img:map
    }
]
export const service=[
    {
        title:'Coffee in its Purest Form.',
        description:'We believe the best coffee is the one nature already perfected.  we ensure the bean never loses its original character, terroir, or soul.',
        img:drink
    },
      {
        title:'Effortless Harvest. Zero Waste.',
        description:'We treat the harvest as a cycle, not a extraction. Our "Ease-of-Harvest" philosophy uses natural canopy management to make picking intuitive and gentle on the environment.',
        img:harvest
    },
     {
        title:'Roasted for Wellness.',
        description:'We don’t just roast for flavor; we roast for vitality. Our precision-controlled thermal profiles maximize the retention of Chlorogenic Acids (CGAs)—the natural antioxidants found in green coffee.',
        img:spresso
    }
    
]

export const process=[
    {
        title:' Medium Roast',
        description:'The journey begins with a careful medium roast, balancing the natural acidity of the bean with a rich, developed body. ',
        img:roast
    },
    {
        title:'Fine "Flour" Grind',
        description:"Once roasted, the beans are ground to an ultra-fine consistency, similar to the texture of flour.",
        img:grind
    },
    {
        title:'Traditional Boiling',
        description:'By simmering the grounds in the water, you create a deep, full-bodied infusion that captures the coffee in its authentic form.',
        img:boil
    }

]

export const order=[
    {
        title:'Yirgacheffe Coffee Bean',
        img:pouch1
    },
    {
        title:'Sidamo Coffee Bean',
        img:pouch2
    },
    {
        title:'Harrar Coffee Bean',
        img:pouch8
    },
    {
        title:'Jimma Coffee Bean',
        img:pouch4
    },
    {
        title:'Guji Coffee Bean',
        img:pouch5
    },
    {
        title:'Tepi Coffee Bean',
        img:pouch6
    }
    

]