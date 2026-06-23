import { IoMdArrowDropup, IoMdArrowDropdown } from "react-icons/io";
interface Props {
  step: number;
  title: string;
  count: number;
  isOpen: boolean;
  icon: string;
  onToggle: () => void;
}
import step1Icon from '../../assets/icons/step-1.png';
import step2Icon from '../../assets/icons/step-2.png';
import step3Icon from '../../assets/icons/step-3.png';
import step4Icon from '../../assets/icons/step-4.png';

const iconMap: Record<number, string> = {
  1: step1Icon,
  2: step2Icon,
  3: step3Icon,
  4: step4Icon
};

export const StepHeader = ({ step, title, count, isOpen, onToggle }: Props) => (
  <div>
    <p className="text-[12px] p-4 font-bold text-black uppercase text-start border-b pb-2 mb-2 border-black">STEP {step} OF 4</p>
    <button
      onClick={onToggle}
      className="w-full flex justify-between p-4 transition-colors"
    >
      <div>
        <div className="flex items-center gap-2">
          <img src={iconMap[step]} alt={`Step ${step}`} className="w-7 h-7" />
          <div className="text-left">
            <h2 className="text-[22px] font-bold">{title}</h2>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-4 text-sm font-bold text-indigo-600">
        {count > 0 && <span>{count} selected</span>}
        {isOpen ? <IoMdArrowDropup className="md:text-3xl text-xl" /> : <IoMdArrowDropdown className="md:text-3xl text-xl" />}
      </div>
    </button>
  </div>
);


