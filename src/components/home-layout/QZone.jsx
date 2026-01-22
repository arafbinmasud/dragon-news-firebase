import classImg from "../../assets/class.png";
import playImg from "../../assets/playground.png";
import swimmingImg from "../../assets/swimming.png";

const QZone = () => {
  return (
    <div className='bg-base-200 p-3'>
        <h2 className='font-bold mb-5'>Q-Zone</h2>

        <div className="space-y-5 p-3">
            <img className="w-full" src={swimmingImg} alt="" />
            <img className="w-full"  src={classImg} alt="" />
            <img className="w-full" src={playImg} alt="" />
        </div>
    </div>
  )
}

export default QZone 