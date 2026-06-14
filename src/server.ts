import app from "./app";
import {env} from './infrastructure/configs/env';

const port = env.PORT;

app.listen(port,()=>{

    console.log(`Server is running at port ${port}`);

});