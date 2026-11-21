

const StatCard = ({s}) => {
    return (
        <div className=" rounded-2xl text-center shadow-2xl p-4">
                                <h3 className="text-lg font-bold">{s.label}</h3>
                            <p className="text-4xl font-semibold">{s?.value}</p>
                            </div>
    );
};

export default StatCard;