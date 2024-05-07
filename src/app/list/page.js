export default async function List() {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}diarys?_sort=-registDateTime`, { cache: 'no-store' });
    const data = await res.json();
    return (
    <div className="horizontal-align">
        {data.map((diary) => (
        <div className="card">
            <div className="card-body">
                <h5 className="card-title">{diary.title}</h5>
                <h6 className="card-subtitle mb-2 text-muted">Card Subtitle</h6>
                <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                <a href="#" className="card-link">Card link</a>
                <a href="#" className="card-link">Another link</a>
            </div>
        </div>
        ))}
    </div>
    );
    }