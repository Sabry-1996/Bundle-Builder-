const productImages = import.meta.glob('../assets/**/*.png', { eager: true });

export const getProductImage = (imageName: string) => {
  const path = `../assets/${imageName}`;
  return (productImages[path] as { default: string; })?.default;
};