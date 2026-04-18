import { useActionState } from "react";
import supabase from '../supabase-client';

function From({metrics}){
    const [error, submitAction, isPending] = useActionState(
        async(previousState, FormData) => {
            const newDeal ={
                name: FormData.get('name'),
                value: FormData.get('value'),
            };
            console.log(newDeal);
            const {error} = await supabase.from('sales_deals').insert(newDeal);

            if (error){
                console.error("Error Adding Deal: ", error.message);
                return new Error("Failed to add deal");
            }
            return null;
        },
        null
    )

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
                

                <label htmlFor="deal-name">
                    Name:
                    <select name="name" id="del-name" defaultValue={metrics?.[0]?.name || ''} aria-required="true" aria-invalid={error? 'true' : 'false'}
                    disabled={isPending}
                    >
                        {generateOptions()}
                    </select>
                </label>

                <label htmlFor="deal-value">
                    Amount: $
                    <input type="number" id="deal-value" 
                    name="value" 
                    defaultValue={0}
                    className="amount-input"
                    min="0"
                    step="10"
                    aria-required="true"
                    aria-label="Deal amount in dollars"
                    disabled={isPending} />
                </label>

                <button type="submit"
                disabled={isPending}
                aria-busy={isPending}>
                    {isPending? 'Adding...' : "Add Deal"}
                </button>
            </form>

                {error && (
                    <div role="alert" className="error-message">
                        {error.message}
                    </div>
                )}

        </div>
    );
};

export default Form;