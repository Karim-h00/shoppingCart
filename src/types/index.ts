export type CartItems = {
    id: number,
    title: string,
    image: string;
    price: number,
    quantity: number,
  }
  
  export type ProductType = {
    id: number;
    title: string;
    price: number;
    description: string;
    image: string;
    rating: {
      rate: number;
      count: number;
    }
  }
  
  export type PaginationProps = {
    currentPage: number;
    totalPages: number;
    onChange: (page: number) => void;
    maxVisiblePages: number;
  }