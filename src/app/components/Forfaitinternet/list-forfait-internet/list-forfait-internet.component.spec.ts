import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListForfaitInternetComponent } from './list-forfait-internet.component';

describe('ListForfaitInternetComponent', () => {
  let component: ListForfaitInternetComponent;
  let fixture: ComponentFixture<ListForfaitInternetComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListForfaitInternetComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListForfaitInternetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
