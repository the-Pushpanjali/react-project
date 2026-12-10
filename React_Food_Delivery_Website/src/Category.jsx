
import { TiThSmallOutline } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { TbSoup } from "react-icons/tb";
import { CiBowlNoodles } from "react-icons/ci";
import { MdOutlineFoodBank } from "react-icons/md";
import { GiFullPizza } from "react-icons/gi";
import { GiHamburger } from "react-icons/gi";

const categories = [
    {
        id: 1,
        name: "All",
        category: "All",
        icon: <TiThSmallOutline className="w-[60px] h-[60px] text-green-600" />,
    },
    {
        id: 2,
        name: "Breakfast",
        category: "breakfast",
        icon: <MdOutlineFreeBreakfast className="w-[60px] h-[60px] text-green-600" />,
    },
    {
        id: 3,
        name: "Soup",
        category: "soups",
        icon: <TbSoup className="w-[60px] h-[60px] text-green-600" />,
    },
    {
        id: 4,
        name: "Noodles",
        category: "pasta",
        icon: <CiBowlNoodles className="w-[60px] h-[60px] text-green-600" />,
    },
    {
        id: 5,
        name: "Food",
        category: "main_course",
        icon: <MdOutlineFoodBank className="w-[60px] h-[60px] text-green-600" />,
    },
    {
        id: 6,
        name: "Pizza",
        category: "pizza",
        icon: <GiFullPizza className="w-[60px] h-[60px] text-green-600" />,
    },
    {
        id: 7,
        name: "Burger",
        category: "burger",
        icon: <GiHamburger className="w-[60px] h-[60px] text-green-600" />,
    },
];

export default categories;
