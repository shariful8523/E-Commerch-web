import Banner from '../../assets/Banner/sales.webp';

const SaleBanner = () => {
    return (
        <div className="max-w-7xl mx-auto mt-4 px-2">
            <img
                className="w-full h-auto rounded-lg object-cover"
                src={Banner}
                alt="Sale Banner"
            />
        </div>
    );
};

export default SaleBanner;
