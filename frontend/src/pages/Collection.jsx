import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext'
import { assets } from '../assets/assets';
import Title from '../components/Title'
import ProductItem from '../components/ProductItem';

const Collection = () => {
  const {products} = useContext(ShopContext);
  const [showFilter, setShowFilter] = useState(false)
  const [showProduct, setShowProduct] = useState([])

  useEffect(() => {
    setShowProduct(products);
  }, [])
  

  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 border-t'>
        {/* Filter Options */}
        <div className='min-w-60 mt-2'>
            <p onClick={()=> setShowFilter(!showFilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2'>FILTERS
              <img className={`h-3 sm:hidden ${showFilter? 'rotate-90':''} `} src={assets.dropdown_icon} alt="" />
            </p>
            {/* Category Filter */}
            <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '':'hidden'} sm:block`}>
                <p className='mb-3 text-sm font-medium'>CATEGORY</p>
                <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
                    <p className='flex gap-2'>
                      <input type="checkbox" className='w-3' value={'Men'}/> Men
                    </p>
                    <p className='flex gap-2'>
                      <input type="checkbox" className='w-3' value={'Women'}/> Women
                    </p>
                    <p className='flex gap-2'>
                      <input type="checkbox" className='w-3' value={'Kids'}/> Kids
                    </p>
                </div>
                 
            </div>
             {/* SubCategories */}
            <div className={`border border-gray-300 pl-5 py-3 my-5 ${showFilter ? '':'hidden'} sm:block`}>
                <p className='mb-3 text-sm font-medium'>TYPE</p>
                <div className='flex flex-col gap-2 text-sm font-light text-gray-700'>
                    <p className='flex gap-2'>
                      <input type="checkbox" className='w-3' value={'TopWear'}/> TopWear
                    </p>
                    <p className='flex gap-2'>
                      <input type="checkbox" className='w-3' value={'BottomWear'}/> BottomWear
                    </p>
                    <p className='flex gap-2'>
                      <input type="checkbox" className='w-3' value={'WinterWear'}/> WinterWear
                    </p>
                </div>
                 
            </div> 
        </div>

        {/* Right Side */}
        <div className='flex-1 mt-3'>
            <div className='flex justify-between text-base sm:text-2xl mb-4 '>
              <Title text1={'ALL'} text2={'COLLECTIONS'}/>
              {/* Product Sort */}
              <select className='border-2 border-gray-300 text-sm px-2'>
                <option value="relevant">Sort by: Relevant</option>
                <option value="low-high">Sort by: low to high</option>
                <option value="high-low">Sort by: high to  low</option>
              </select>

            </div>

            {/* Map Products */}
            <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6 '>
                  {
                    showProduct.map((items,index)=>(
                      <ProductItem key={index} id={items._id} name={items.name}  price={items.price} image={items.image}/>
                    ))
                  }
            </div>
        </div>
    </div>
  )
}

export default Collection
