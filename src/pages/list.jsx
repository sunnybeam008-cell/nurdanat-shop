import Item from "./item";

function List({ products }) {
  return (
    <div className="jewelry-list">
      {products.map(item => (
        <Item
          key={item.id}
          item={item}
        />
      ))}
    </div>
  );
}

export default List;