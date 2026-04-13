const sequelize = require('./config/mysql');
const connectMongo = require('./config/mongo');

const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');

const app = express();

app.use(express.json());

app.use('/users', userRoutes);
app.use('/products', productRoutes);

sequelize.sync();
connectMongo();

module.exports = app;