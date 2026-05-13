import { useDispatch } from "react-redux";

import { setFilter } from "./taskSlice";

function Filter() {
  const dispatch = useDispatch();

  return (
    <div style={{ marginTop: "20px" }}>
      <button onClick={() => dispatch(setFilter("all"))}>
        Toutes
      </button>

      <button onClick={() => dispatch(setFilter("done"))}>
        Terminées
      </button>

      <button onClick={() => dispatch(setFilter("notDone"))}>
        Non terminées
      </button>
    </div>
  );
}

export default Filter;