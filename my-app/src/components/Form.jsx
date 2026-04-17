function From({metrics}){

    const generateOptions = () => {
        return metrics.map((metric) =>(
            <option key={metric.name} value="metric.name">
                {metric.name}
            </option>
        ));
    };

    return(
        <div className="add-form-container">
            <form aria-label="Add new sales deal" aria-describedby="form-description">
                <div id="form-description" className="sr-only">
                    Use this form to ad a new sales deal.Select a sales rep and enter the amount
                </div>
                
            </form>
        </div>
    )
}