import { useState, useRef } from 'react'
import { BASEURL } from "@config";
import { type ProductType } from '@types';
import Card from '../components/Card'
import Carousel from '../components/Carousel';
import Pagination from '../components/Pagination';
import { useFetchData } from '../hooks/UseFetchData';
import { NavLink } from 'react-router-dom';

function Shop() {

  const [currentPage, setCurrentPage] = useState<number>(1);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const {data, isLoading, error, success} = useFetchData<ProductType[]>(`${BASEURL}products`)

  const postsPerPage: number = 5;

  const indexOfLastPost = currentPage * postsPerPage; 
  const indexOfFirstPost = (currentPage - 1) * postsPerPage; 
  const currentProducts =  data ? data.slice(indexOfFirstPost, indexOfLastPost) : [];
  const totalPages: number = data ? Math.ceil(data.length / postsPerPage) : 0;

  return (
    <>
    {
      success === false && isLoading === true ? (
        <p>loading...</p>
      ) : error ?(
        <>
        <p>error</p>
        {console.log(error)}
        </>
      ) : data? (
        <div className="scrollable-area" ref={wrapperRef}>
          <main>
            <Carousel />
            <div className="shop">
              {currentProducts.map(product => (
                <NavLink key={product.id} to={`/shop/${product.id}`}>
                  <Card product={product} />
                </NavLink>
              ))}
            </div>
            <Pagination 
              currentPage={currentPage}
              totalPages={totalPages}
              onChange={(page)=>{
                setCurrentPage(page);
                wrapperRef.current?.scrollTo({top: 0, behavior: 'smooth'})
              }}
              maxVisiblePages={5}
              />
          </main>
        </div>
      ) : (
        null
      )
    }
    </>
  )
}

export default Shop;