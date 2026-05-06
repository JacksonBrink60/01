import Hero from "./BootStrapHero";
function BootStrapDemo(){
    const cards = [
        {
          title: "Card 1",
          text: "This is a simple card example.",
          img: "https://picsum.photos/900/600?random=1",
        },
        {
          title: "Card 2",
          text: "This is a simple card example.",
          img: "https://picsum.photos/900/600?random=2",
        },
        {
          title: "Card 3",
          text: "This is a simple card example.",
          img: "https://picsum.photos/900/600?random=3",
        },
        {
          title: "Card 4",
          text: "This is a simple card example.",
          img: "https://picsum.photos/900/600?random=4",
        },
      ];
    return (
        <>
            <Hero image={"https://picsum.photos/900/600?random=4"}></Hero>
            <h1 className="text-primary">Bootstrap components</h1>
            <div className="container mt-4">
                <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-2">
                    {cards.map((card, index) => (
                      <div className="col">
                          <BSCard data={card} key={index} classList={""}></BSCard>
                      </div>
                    ))}
                </div>
            </div>
        </>
    )
}

function BSCard({data, classList="card h-100"}){
    return (
    <div className={`card p-3 ${classList}`}>
        <img src={data.img} className="card-img-top" alt={data.title}></img>
        <div className="card-body d-flex flex-column">
            <h5 className="card-title">{data.title}</h5>
            <p className="card-text">{data.text}</p>
        </div>
    </div>)
}

export default BootStrapDemo