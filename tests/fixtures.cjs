'use strict'
const {run,routes}=require('./routes.cjs')
// Eight independent ordinary campaigns, each waiting at its last result.
module.exports=routes.map(options=>run(options,true))
