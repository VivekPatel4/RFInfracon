import ImageBanner from '@/components/ui/ImageBanner'

const ServiceLocation = () => {
  return (
    <>
      <ImageBanner
        backgroundImage="/service-location/banner.png"
        breadcrumbText='SERVICE LOCATION'
        children={<h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-(--text-white) mb-4 md:mb-6">
          <span className="text-(--text-white)">Building Gujarat's</span><br /><span>Industrial Infrastructure </span>
        </h1>}
        description='Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla facilisi. Suspendisse potenti. Sed id sapien nec turpis accumsan tempus vel a urna. Vivamus ac justo id sapien fermentum pretium.'
      />
      <div>Service Location</div>
    </>
  )
}

export default ServiceLocation