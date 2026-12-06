import TestimonialSlider from "./TestimonialSlider";

const ALLOWED_STATUSES = new Set(["active", "approved"]);

const ClientTestimonial = ({ reviews = [] }) => {
  const activeReviews = (Array.isArray(reviews) ? reviews : []).filter((review) => {
    const status = review?.status?.toLowerCase();
    return (!status || ALLOWED_STATUSES.has(status)) && review?.comment?.trim();
  });

  if (activeReviews.length === 0) {
    return null;
  }

  return (
    <TestimonialSlider
      reviews={activeReviews}
      title="Happy Clients"
      description="Trusted feedback from global manufacturers running KYD automated production lines."
    />
  );
};

export default ClientTestimonial;
