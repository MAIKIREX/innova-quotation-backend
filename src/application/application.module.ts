import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { CompaniesModule } from './companies/companies.module';
import { CustomersModule } from './customers/customers.module';
import { ProductsModule } from './products/products.module';
import { QuotationsModule } from './quotations/quotations.module';

@Module({
  imports: [UsersModule, CompaniesModule, CustomersModule, ProductsModule, QuotationsModule],
})
export class ApplicationModule {}
