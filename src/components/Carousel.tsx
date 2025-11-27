import { useState } from 'react'

function Carousel(){

    const [imageIndex, setImageIndex] =  useState<number>(0)

    const images: string[] = [
        "istockphoto-1418783006-1024x1024.jpg",
        "istockphoto-1458782106-1024x1024.jpg",
        "istockphoto-1467597986-1024x1024.jpg"
    ]

    function handleNext(){
        setImageIndex(prev => (prev + 1) % images.length);
    }

    function handlePrevious(){
        setImageIndex(prev => (prev - 1 + images.length) % images.length);
    }
    function getPrevious(i: number){
        return  (i - 1 + images.length) % images.length;
    }
    function getNext(i: number){
        return  (i + 1) % images.length;
    }

    const prevIndex = getPrevious(imageIndex)
    const nextIndex = getNext(imageIndex)
    return(
        <div className="carousel">
            <div className="carousel-imgs">
                <div className="prev-img">
                    <img src={images[prevIndex]} alt="" />
                </div>
                <div className="current-img">
                    <img src={images[imageIndex]} />
                </div>
                <div className="next-img">
                    <img src={images[nextIndex]} alt="" />
                </div>
            </div>
            <button className = "carousel-next" onClick={()=> handleNext()}>{'>'}</button>
            <button className = "carousel-prev" onClick={()=> handlePrevious()}>{'<'}</button>
        </div>
    )
}
export default Carousel