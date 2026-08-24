import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchMasterData } from "../features/master/masterSlice";

export default function useMaster() {
    const dispatch = useDispatch();
    const master = useSelector(
        state => state.master
    );

    useEffect(() => {
        if (!master.loaded) {
            dispatch(fetchMasterData());
        }

    }, [dispatch, master.loaded]);

    return master;

}