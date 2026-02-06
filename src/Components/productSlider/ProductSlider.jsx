import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import { Navigation } from 'swiper/modules';
import ProductItems from '../../Components/ProductItems/ProductItems';
import { useContext } from 'react';
import { MyContext } from '../../App';

const ProductSlider = ({
  items = 4,
  productData = [],
  linkToDetails = false,
  onProductClick,
  onAddToWishlist,
  onAddToCompare,
  onQuickView
}) => {
  const { handleOpenProductDetailModel } = useContext(MyContext);
  const handleClick = (product) => {
    if (onProductClick) {
      onProductClick(product);
    } else if (product?.id) {
      handleOpenProductDetailModel(product.id);
    }
  };

  if (!Array.isArray(productData) || productData.length === 0) {
    return null;
  }
  return (
    <div className="productSlider py-5">
      <Swiper
        slidesPerView={items}
        spaceBetween={10}
        navigation={true}
        modules={[Navigation]}
        className="mySwiper"
      >
        {productData.map((product) => {
          // Ensure product has a valid unique id
          if (!product.id) {
            console.warn('Missing product ID:', product);
            return null; // skip product without ID
          }

          return (
            <SwiperSlide key={product.id}>
              {linkToDetails ? (
                <Link to={`/product/${product.id}`}>
                  <ProductItems product={product} />
                </Link>
              ) : (
                <ProductItems
                  product={product}
                  onClick={() => handleOpenProductDetailModel(product.id)}
                  onAddToWishlist={() => onAddToWishlist?.(product)}
                  onAddToCompare={() => onAddToCompare?.(product)}
                  onQuickView={() => onQuickView?.(product)}
                />
              )}
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
};

export default ProductSlider;
