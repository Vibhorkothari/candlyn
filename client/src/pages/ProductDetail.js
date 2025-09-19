import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FiShoppingCart, FiHeart, FiStar, FiArrowLeft, FiShare2 } from 'react-icons/fi';
import { useCart } from '../context/CartContext';

const ProductDetailContainer = styled.div`
  min-height: 100vh;
  background: ${props => props.theme.colors.background};
  padding: ${props => props.theme.spacing['2xl']} 0;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    padding: ${props => props.theme.spacing.xl} 0;
  }
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    padding: ${props => props.theme.spacing.lg} 0;
  }
`;

const ProductContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${props => props.theme.spacing.lg};
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    padding: 0 ${props => props.theme.spacing.md};
  }
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    padding: 0 ${props => props.theme.spacing.sm};
  }
`;

const BackButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  color: ${props => props.theme.colors.textLight};
  text-decoration: none;
  font-weight: 500;
  margin-bottom: ${props => props.theme.spacing['2xl']};
  transition: color 0.3s ease;
  
  &:hover {
    color: ${props => props.theme.colors.primary};
  }
`;

const ProductMain = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${props => props.theme.spacing['4xl']};
  margin-bottom: ${props => props.theme.spacing['4xl']};
  
  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    grid-template-columns: 1fr;
    gap: ${props => props.theme.spacing['2xl']};
  }
`;

const ProductImages = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.lg};
`;

const MainImage = styled.div`
  width: 100%;
  height: 500px;
  background: linear-gradient(45deg, ${props => props.theme.colors.gray[100]}, ${props => props.theme.colors.gray[200]});
  border-radius: ${props => props.theme.borderRadius.xl};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: ${props => props.theme.fontSizes['6xl']};
  color: ${props => props.theme.colors.primary};
  position: relative;
  overflow: hidden;
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    height: 400px;
    font-size: ${props => props.theme.fontSizes['5xl']};
  }
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    height: 300px;
    font-size: ${props => props.theme.fontSizes['4xl']};
  }
`;

const ThumbnailImages = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.md};
  overflow-x: auto;
  padding-bottom: ${props => props.theme.spacing.sm};
`;

const Thumbnail = styled.div`
  min-width: 80px;
  height: 80px;
  background: linear-gradient(45deg, ${props => props.theme.colors.gray[100]}, ${props => props.theme.colors.gray[200]});
  border-radius: ${props => props.theme.borderRadius.lg};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &.active {
    border: 2px solid ${props => props.theme.colors.primary};
  }
  
  &:hover {
    transform: scale(1.05);
  }
`;

const ProductInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing.lg};
`;

const ProductTitle = styled.h1`
  font-size: ${props => props.theme.fontSizes['4xl']};
  color: ${props => props.theme.colors.text};
  margin-bottom: ${props => props.theme.spacing.md};
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    font-size: ${props => props.theme.fontSizes['3xl']};
  }
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    font-size: ${props => props.theme.fontSizes['2xl']};
  }
`;

const ProductScent = styled.p`
  font-size: ${props => props.theme.fontSizes.lg};
  color: ${props => props.theme.colors.textLight};
  margin-bottom: ${props => props.theme.spacing.lg};
  
  @media (max-width: ${props => props.theme.breakpoints.sm}) {
    font-size: ${props => props.theme.fontSizes.md};
  }
`;

const Rating = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  margin-bottom: ${props => props.theme.spacing.lg};
  
  .stars {
    display: flex;
    gap: 2px;
  }
  
  .rating-text {
    color: ${props => props.theme.colors.textLight};
  }
`;

const PriceContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.lg};
  margin-bottom: ${props => props.theme.spacing.lg};
`;

const Price = styled.span`
  font-size: ${props => props.theme.fontSizes['3xl']};
  font-weight: 700;
  color: ${props => props.theme.colors.primary};
`;

const OriginalPrice = styled.span`
  font-size: ${props => props.theme.fontSizes.xl};
  color: ${props => props.theme.colors.gray[400]};
  text-decoration: line-through;
`;

const DiscountBadge = styled.span`
  background: ${props => props.theme.colors.error};
  color: ${props => props.theme.colors.white};
  font-size: ${props => props.theme.fontSizes.sm};
  font-weight: 600;
  padding: ${props => props.theme.spacing.sm} ${props => props.theme.spacing.md};
  border-radius: ${props => props.theme.borderRadius.md};
`;

const ProductDescription = styled.div`
  margin-bottom: ${props => props.theme.spacing.xl};
  
  h3 {
    font-size: ${props => props.theme.fontSizes.xl};
    color: ${props => props.theme.colors.text};
    margin-bottom: ${props => props.theme.spacing.md};
  }
  
  p {
    line-height: 1.8;
    color: ${props => props.theme.colors.textLight};
  }
`;

const ProductSpecs = styled.div`
  margin-bottom: ${props => props.theme.spacing.xl};
  
  h3 {
    font-size: ${props => props.theme.fontSizes.xl};
    color: ${props => props.theme.colors.text};
    margin-bottom: ${props => props.theme.spacing.md};
  }
`;

const SpecItem = styled.div`
  display: flex;
  justify-content: space-between;
  padding: ${props => props.theme.spacing.md} 0;
  border-bottom: 1px solid ${props => props.theme.colors.gray[200]};
  
  &:last-child {
    border-bottom: none;
  }
  
  .label {
    font-weight: 500;
    color: ${props => props.theme.colors.text};
  }
  
  .value {
    color: ${props => props.theme.colors.textLight};
  }
`;

const QuantitySelector = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.lg};
  margin-bottom: ${props => props.theme.spacing.xl};
  
  h3 {
    font-size: ${props => props.theme.fontSizes.lg};
    color: ${props => props.theme.colors.text};
  }
`;

const QuantityControls = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing.sm};
  background: ${props => props.theme.colors.gray[100]};
  border-radius: ${props => props.theme.borderRadius.md};
  padding: ${props => props.theme.spacing.sm};
`;

const QuantityButton = styled.button`
  background: ${props => props.theme.colors.white};
  border: 1px solid ${props => props.theme.colors.gray[300]};
  border-radius: ${props => props.theme.borderRadius.sm};
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${props => props.theme.colors.primary};
    color: ${props => props.theme.colors.white};
  }
`;

const QuantityInput = styled.input`
  width: 60px;
  text-align: center;
  border: none;
  background: none;
  font-weight: 600;
  font-size: ${props => props.theme.fontSizes.lg};
`;

const ActionButtons = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing.lg};
  margin-bottom: ${props => props.theme.spacing.xl};
  
  @media (max-width: ${props => props.theme.breakpoints.md}) {
    flex-direction: column;
  }
`;

const PrimaryButton = styled.button`
  flex: 1;
  background: ${props => props.theme.colors.primary};
  color: ${props => props.theme.colors.white};
  border: none;
  border-radius: ${props => props.theme.borderRadius.md};
  padding: ${props => props.theme.spacing.lg};
  font-size: ${props => props.theme.fontSizes.lg};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${props => props.theme.spacing.sm};
  
  &:hover {
    background: ${props => props.theme.colors.secondary};
    transform: translateY(-2px);
    box-shadow: ${props => props.theme.shadows.lg};
  }
  
  &:disabled {
    background: ${props => props.theme.colors.gray[300]};
    cursor: not-allowed;
    transform: none;
  }
`;

const SecondaryButton = styled.button`
  background: ${props => props.theme.colors.white};
  color: ${props => props.theme.colors.primary};
  border: 2px solid ${props => props.theme.colors.primary};
  border-radius: ${props => props.theme.borderRadius.md};
  padding: ${props => props.theme.spacing.lg};
  font-size: ${props => props.theme.fontSizes.lg};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${props => props.theme.spacing.sm};
  
  &:hover {
    background: ${props => props.theme.colors.primary};
    color: ${props => props.theme.colors.white};
  }
`;

const ProductTabs = styled.div`
  background: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.xl};
  box-shadow: ${props => props.theme.shadows.md};
  overflow: hidden;
`;

const TabHeaders = styled.div`
  display: flex;
  border-bottom: 1px solid ${props => props.theme.colors.gray[200]};
`;

const TabHeader = styled.button`
  flex: 1;
  background: ${props => props.$active ? props.theme.colors.white : props.theme.colors.gray[100]};
  color: ${props => props.$active ? props.theme.colors.primary : props.theme.colors.textLight};
  border: none;
  padding: ${props => props.theme.spacing.lg};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  
  &:hover {
    background: ${props => props.$active ? props.theme.colors.white : props.theme.colors.gray[200]};
  }
`;

const TabContent = styled.div`
  padding: ${props => props.theme.spacing.xl};
  
  h3 {
    font-size: ${props => props.theme.fontSizes.xl};
    color: ${props => props.theme.colors.text};
    margin-bottom: ${props => props.theme.spacing.md};
  }
  
  p {
    line-height: 1.8;
    color: ${props => props.theme.colors.textLight};
    margin-bottom: ${props => props.theme.spacing.md};
  }
`;

// Mock product data
const mockProduct = {
  id: 1,
  name: "Lavender Dreams",
  price: 24.99,
  originalPrice: 29.99,
  category: "scented",
  images: ["/api/placeholder/600/600"],
  rating: 4.8,
  reviewCount: 127,
  scent: "Lavender & Vanilla",
  burnTime: "40-50 hours",
  materials: ["Soy Wax", "Cotton Wick", "Essential Oils"],
  description: "Experience the calming embrace of lavender fields with our Lavender Dreams candle. This handcrafted soy wax candle combines the soothing scent of French lavender with sweet vanilla notes, creating a perfect atmosphere for relaxation and tranquility.",
  detailedDescription: "Our Lavender Dreams candle is carefully crafted using premium soy wax and a cotton wick for a clean, even burn. The fragrance is a carefully balanced blend of French lavender essential oil and Madagascar vanilla, creating a scent that's both calming and luxurious. Each candle is hand-poured in small batches to ensure quality and consistency.",
  careInstructions: "For best results, allow the candle to burn long enough for the wax to melt across the entire surface on the first burn. This will help prevent tunneling and ensure an even burn throughout the candle's life. Trim the wick to 1/4 inch before each burn and keep the candle away from drafts.",
  ingredients: "Soy wax, cotton wick, lavender essential oil, vanilla fragrance oil, natural colorants"
};

const ProductDetail = () => {
  const { id } = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState('description');
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const { addToCart } = useCart();

  const product = mockProduct; // In real app, fetch by id

  const handleAddToCart = async () => {
    setIsAddingToCart(true);
    addToCart(product, quantity);
    setTimeout(() => setIsAddingToCart(false), 1000);
  };

  const toggleWishlist = () => {
    setIsWishlisted(!isWishlisted);
  };

  const calculateDiscount = () => {
    if (product.originalPrice && product.price < product.originalPrice) {
      return Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    }
    return 0;
  };

  const discount = calculateDiscount();

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FiStar key={i} fill="#D4AF37" color="#D4AF37" />);
    }

    if (hasHalfStar) {
      stars.push(<FiStar key="half" fill="#D4AF37" color="#D4AF37" />);
    }

    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<FiStar key={`empty-${i}`} color="#E5E5E5" />);
    }

    return stars;
  };

  return (
    <ProductDetailContainer>
      <ProductContent>
        <BackButton to="/products">
          <FiArrowLeft />
          Back to Products
        </BackButton>

        <ProductMain>
          <ProductImages>
            <MainImage>
              🕯️
            </MainImage>
            <ThumbnailImages>
              {[1, 2, 3, 4].map((index) => (
                <Thumbnail
                  key={index}
                  className={selectedImage === index ? 'active' : ''}
                  onClick={() => setSelectedImage(index)}
                >
                  🕯️
                </Thumbnail>
              ))}
            </ThumbnailImages>
          </ProductImages>

          <ProductInfo>
            <ProductTitle>{product.name}</ProductTitle>
            <ProductScent>{product.scent}</ProductScent>

            <Rating>
              <div className="stars">
                {renderStars(product.rating)}
              </div>
              <span className="rating-text">
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </Rating>

            <PriceContainer>
              <Price>${product.price}</Price>
              {product.originalPrice && product.originalPrice > product.price && (
                <>
                  <OriginalPrice>${product.originalPrice}</OriginalPrice>
                  {discount > 0 && <DiscountBadge>Save {discount}%</DiscountBadge>}
                </>
              )}
            </PriceContainer>

            <ProductDescription>
              <p>{product.description}</p>
            </ProductDescription>

            <ProductSpecs>
              <h3>Product Details</h3>
              <SpecItem>
                <span className="label">Burn Time</span>
                <span className="value">{product.burnTime}</span>
              </SpecItem>
              <SpecItem>
                <span className="label">Materials</span>
                <span className="value">{product.materials.join(', ')}</span>
              </SpecItem>
              <SpecItem>
                <span className="label">Category</span>
                <span className="value">{product.category}</span>
              </SpecItem>
            </ProductSpecs>

            <QuantitySelector>
              <h3>Quantity</h3>
              <QuantityControls>
                <QuantityButton onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                  -
                </QuantityButton>
                <QuantityInput
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  min="1"
                />
                <QuantityButton onClick={() => setQuantity(quantity + 1)}>
                  +
                </QuantityButton>
              </QuantityControls>
            </QuantitySelector>

            <ActionButtons>
              <PrimaryButton onClick={handleAddToCart} disabled={isAddingToCart}>
                {isAddingToCart ? 'Adding...' : 'Add to Cart'}
                <FiShoppingCart />
              </PrimaryButton>
              <SecondaryButton onClick={toggleWishlist}>
                <FiHeart fill={isWishlisted ? '#F4A6C7' : 'none'} />
                Wishlist
              </SecondaryButton>
            </ActionButtons>

            <ActionButtons>
              <SecondaryButton>
                <FiShare2 />
                Share
              </SecondaryButton>
            </ActionButtons>
          </ProductInfo>
        </ProductMain>

        <ProductTabs>
          <TabHeaders>
            <TabHeader
              $active={activeTab === 'description'}
              onClick={() => setActiveTab('description')}
            >
              Description
            </TabHeader>
            <TabHeader
              $active={activeTab === 'care'}
              onClick={() => setActiveTab('care')}
            >
              Care Instructions
            </TabHeader>
            <TabHeader
              $active={activeTab === 'ingredients'}
              onClick={() => setActiveTab('ingredients')}
            >
              Ingredients
            </TabHeader>
          </TabHeaders>

          <TabContent>
            {activeTab === 'description' && (
              <div>
                <h3>About This Candle</h3>
                <p>{product.detailedDescription}</p>
              </div>
            )}

            {activeTab === 'care' && (
              <div>
                <h3>Caring for Your Candle</h3>
                <p>{product.careInstructions}</p>
              </div>
            )}

            {activeTab === 'ingredients' && (
              <div>
                <h3>Ingredients</h3>
                <p>{product.ingredients}</p>
              </div>
            )}
          </TabContent>
        </ProductTabs>
      </ProductContent>
    </ProductDetailContainer>
  );
};

export default ProductDetail;
