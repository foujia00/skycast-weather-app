

const RecoCard = ({reco}) => {
    return (
        <div className="shadow-2xl rounded-2xl p-5">
                    <h2 className="text-blue-950 font-bold text-2xl">Smart Recommandations</h2>
                    <div>
                        {
                          reco?.text
                        }
                    </div>
                </div>
    );
};

export default RecoCard;