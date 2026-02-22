const asyncWrapper = (theFunc) => (req, res, next) => {
    Promise.resolve(theFunc(req,res,next)).catch(next)
}
export default asyncWrapper;